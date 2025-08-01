import { executeQuery } from '../config/database.js';

class Service {
  static async findAll(filters = {}) {
    let query = `
      SELECT s.*, 
             GROUP_CONCAT(DISTINCT u.name) as available_artists,
             COUNT(DISTINCT aps.appointment_id) as total_bookings
      FROM services s
      LEFT JOIN service_artists sa ON s.id = sa.service_id
      LEFT JOIN users u ON sa.artist_id = u.id AND u.is_active = TRUE
      LEFT JOIN appointment_services aps ON s.id = aps.service_id
    `;

    const conditions = [];
    const params = [];

    if (filters.category) {
      conditions.push('s.category = ?');
      params.push(filters.category);
    }

    if (filters.isActive !== undefined) {
      conditions.push('s.is_active = ?');
      params.push(filters.isActive);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' GROUP BY s.id ORDER BY s.popularity_score DESC, s.name';

    return await executeQuery(query, params);
  }

  static async findById(serviceId) {
    const query = `
      SELECT s.*, 
             GROUP_CONCAT(DISTINCT u.name) as available_artists,
             GROUP_CONCAT(DISTINCT u.id) as artist_ids
      FROM services s
      LEFT JOIN service_artists sa ON s.id = sa.service_id
      LEFT JOIN users u ON sa.artist_id = u.id AND u.is_active = TRUE
      WHERE s.id = ?
      GROUP BY s.id
    `;

    const results = await executeQuery(query, [serviceId]);
    return results[0] || null;
  }

  static async findByArtist(artistId) {
    const query = `
      SELECT s.*
      FROM services s
      JOIN service_artists sa ON s.id = sa.service_id
      WHERE sa.artist_id = ? AND s.is_active = TRUE
      ORDER BY s.name
    `;

    return await executeQuery(query, [artistId]);
  }

  static async create(serviceData) {
    const {
      name,
      description,
      category,
      price,
      durationMinutes,
      imageUrl,
      artistIds = []
    } = serviceData;

    const query = `
      INSERT INTO services (name, description, category, price, duration_minutes, image_url)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const result = await executeQuery(query, [
      name, description, category, price, durationMinutes, imageUrl
    ]);

    const serviceId = result.insertId;

    // Link artists to service
    if (artistIds.length > 0) {
      const artistQuery = `
        INSERT INTO service_artists (service_id, artist_id)
        VALUES ${artistIds.map(() => '(?, ?)').join(', ')}
      `;

      const artistParams = [];
      artistIds.forEach(artistId => {
        artistParams.push(serviceId, artistId);
      });

      await executeQuery(artistQuery, artistParams);
    }

    return serviceId;
  }

  static async update(serviceId, updateData) {
    const allowedFields = [
      'name', 'description', 'category', 'price', 'duration_minutes', 
      'image_url', 'is_active'
    ];

    const updates = [];
    const values = [];

    Object.keys(updateData).forEach(key => {
      if (allowedFields.includes(key) && updateData[key] !== undefined) {
        updates.push(`${key} = ?`);
        values.push(updateData[key]);
      }
    });

    if (updates.length === 0) {
      throw new Error('No valid fields to update');
    }

    values.push(serviceId);
    const query = `UPDATE services SET ${updates.join(', ')} WHERE id = ?`;
    
    await executeQuery(query, values);
    return await Service.findById(serviceId);
  }

  static async updatePopularity(serviceId) {
    const query = `
      UPDATE services 
      SET popularity_score = (
        SELECT COUNT(*) FROM appointment_services WHERE service_id = ?
      )
      WHERE id = ?
    `;

    await executeQuery(query, [serviceId, serviceId]);
  }

  static async getPopularServices(limit = 6) {
    const query = `
      SELECT s.*, 
             COUNT(aps.appointment_id) as booking_count,
             GROUP_CONCAT(DISTINCT u.name) as available_artists
      FROM services s
      LEFT JOIN appointment_services aps ON s.id = aps.service_id
      LEFT JOIN service_artists sa ON s.id = sa.service_id
      LEFT JOIN users u ON sa.artist_id = u.id AND u.is_active = TRUE
      WHERE s.is_active = TRUE
      GROUP BY s.id
      ORDER BY booking_count DESC, s.rating DESC
      LIMIT ?
    `;

    return await executeQuery(query, [limit]);
  }
}

export default Service;