import { executeQuery, getConnection } from '../config/database.js';

class Appointment {
  static async create(appointmentData) {
    const connection = await getConnection();
    
    try {
      await connection.beginTransaction();

      const {
        customerId,
        artistId,
        serviceIds,
        appointmentDate,
        startTime,
        endTime,
        durationMinutes,
        totalAmount,
        customerNotes
      } = appointmentData;

      // Create appointment
      const appointmentQuery = `
        INSERT INTO appointments (
          customer_id, artist_id, appointment_date, start_time, end_time,
          duration_minutes, total_amount, customer_notes, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
      `;

      const [appointmentResult] = await connection.execute(appointmentQuery, [
        customerId, artistId, appointmentDate, startTime, endTime,
        durationMinutes, totalAmount, customerNotes
      ]);

      const appointmentId = appointmentResult.insertId;

      // Link services to appointment
      for (const serviceId of serviceIds) {
        const serviceQuery = `
          INSERT INTO appointment_services (appointment_id, service_id)
          VALUES (?, ?)
        `;
        await connection.execute(serviceQuery, [appointmentId, serviceId]);
      }

      await connection.commit();
      return appointmentId;

    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async findByUser(userId, role, filters = {}) {
    let query = `
      SELECT a.*, 
             c.name as customer_name, c.email as customer_email, c.phone as customer_phone,
             ar.name as artist_name, ar.email as artist_email,
             GROUP_CONCAT(s.name) as services,
             SUM(s.price) as calculated_total
      FROM appointments a
      JOIN users c ON a.customer_id = c.id
      JOIN users ar ON a.artist_id = ar.id
      LEFT JOIN appointment_services aps ON a.id = aps.appointment_id
      LEFT JOIN services s ON aps.service_id = s.id
    `;

    const conditions = [];
    const params = [];

    // Role-based filtering
    if (role === 'customer') {
      conditions.push('a.customer_id = ?');
      params.push(userId);
    } else if (role === 'artist') {
      conditions.push('a.artist_id = ?');
      params.push(userId);
    }
    // Admin can see all appointments (no additional condition)

    // Additional filters
    if (filters.status) {
      conditions.push('a.status = ?');
      params.push(filters.status);
    }

    if (filters.date) {
      conditions.push('a.appointment_date = ?');
      params.push(filters.date);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' GROUP BY a.id ORDER BY a.appointment_date DESC, a.start_time DESC';

    return await executeQuery(query, params);
  }

  static async findById(appointmentId) {
    const query = `
      SELECT a.*, 
             c.name as customer_name, c.email as customer_email, c.phone as customer_phone,
             ar.name as artist_name, ar.email as artist_email,
             GROUP_CONCAT(s.name) as services
      FROM appointments a
      JOIN users c ON a.customer_id = c.id
      JOIN users ar ON a.artist_id = ar.id
      LEFT JOIN appointment_services aps ON a.id = aps.appointment_id
      LEFT JOIN services s ON aps.service_id = s.id
      WHERE a.id = ?
      GROUP BY a.id
    `;

    const results = await executeQuery(query, [appointmentId]);
    return results[0] || null;
  }

  static async updateStatus(appointmentId, status, notes = null, role = null) {
    let query = 'UPDATE appointments SET status = ?';
    const params = [status];

    if (notes && role) {
      query += `, ${role}_notes = ?`;
      params.push(notes);
    }

    if (status === 'cancelled') {
      query += ', cancellation_date = NOW()';
      if (notes) {
        query += ', cancellation_reason = ?';
        params.push(notes);
      }
    }

    query += ' WHERE id = ?';
    params.push(appointmentId);

    await executeQuery(query, params);
    return await Appointment.findById(appointmentId);
  }

  static async checkConflicts(artistId, date, startTime, endTime, excludeId = null) {
    let query = `
      SELECT id FROM appointments 
      WHERE artist_id = ? 
        AND appointment_date = ? 
        AND status IN ('pending', 'confirmed', 'in-progress')
        AND (
          (start_time < ? AND end_time > ?) OR
          (start_time < ? AND end_time > ?) OR
          (start_time >= ? AND end_time <= ?)
        )
    `;

    const params = [artistId, date, endTime, startTime, startTime, endTime, startTime, endTime];

    if (excludeId) {
      query += ' AND id != ?';
      params.push(excludeId);
    }

    const results = await executeQuery(query, params);
    return results.length > 0;
  }

  static async getTodaysAppointments(artistId = null) {
    let query = `
      SELECT a.*, 
             c.name as customer_name,
             ar.name as artist_name,
             GROUP_CONCAT(s.name) as services
      FROM appointments a
      JOIN users c ON a.customer_id = c.id
      JOIN users ar ON a.artist_id = ar.id
      LEFT JOIN appointment_services aps ON a.id = aps.appointment_id
      LEFT JOIN services s ON aps.service_id = s.id
      WHERE a.appointment_date = CURDATE()
        AND a.status IN ('pending', 'confirmed', 'in-progress')
    `;

    const params = [];

    if (artistId) {
      query += ' AND a.artist_id = ?';
      params.push(artistId);
    }

    query += ' GROUP BY a.id ORDER BY a.start_time';

    return await executeQuery(query, params);
  }

  static async addReview(appointmentId, customerId, rating, review) {
    const connection = await getConnection();
    
    try {
      await connection.beginTransaction();

      // Update appointment
      const appointmentQuery = `
        UPDATE appointments 
        SET rating = ?, review = ?, review_date = NOW()
        WHERE id = ? AND customer_id = ?
      `;
      await connection.execute(appointmentQuery, [rating, review, appointmentId, customerId]);

      // Get appointment details for review table
      const appointmentDetails = await Appointment.findById(appointmentId);
      
      // Insert into reviews table
      const reviewQuery = `
        INSERT INTO reviews (appointment_id, customer_id, artist_id, service_id, rating, comment, is_verified)
        SELECT ?, ?, ?, aps.service_id, ?, ?, TRUE
        FROM appointment_services aps
        WHERE aps.appointment_id = ?
      `;
      
      await connection.execute(reviewQuery, [
        appointmentId, customerId, appointmentDetails.artist_id, rating, review, appointmentId
      ]);

      // Update artist rating
      const updateArtistQuery = `
        UPDATE users 
        SET rating = (
          SELECT AVG(rating) FROM reviews WHERE artist_id = ?
        ),
        total_reviews = (
          SELECT COUNT(*) FROM reviews WHERE artist_id = ?
        )
        WHERE id = ?
      `;
      
      await connection.execute(updateArtistQuery, [
        appointmentDetails.artist_id, appointmentDetails.artist_id, appointmentDetails.artist_id
      ]);

      await connection.commit();
      return await Appointment.findById(appointmentId);

    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }
}

export default Appointment;