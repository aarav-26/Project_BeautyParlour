import { executeQuery } from '../config/database.js';
import bcrypt from 'bcryptjs';

class User {
  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const results = await executeQuery(query, [email]);
    return results[0] || null;
  }

  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = ?';
    const results = await executeQuery(query, [id]);
    return results[0] || null;
  }

  static async create(userData) {
    const {
      name,
      email,
      password,
      phone,
      role = 'customer'
    } = userData;

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const query = `
      INSERT INTO users (name, email, password, phone, role, email_verified)
      VALUES (?, ?, ?, ?, ?, TRUE)
    `;

    const result = await executeQuery(query, [
      name,
      email,
      hashedPassword,
      phone,
      role
    ]);

    return result.insertId;
  }

  static async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async updateLastLogin(userId) {
    const query = 'UPDATE users SET last_login = NOW() WHERE id = ?';
    await executeQuery(query, [userId]);
  }

  static async updateProfile(userId, updateData) {
    const allowedFields = [
      'name', 'phone', 'date_of_birth', 'street_address', 
      'city', 'state', 'zip_code', 'skin_type', 'allergies'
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

    values.push(userId);
    const query = `UPDATE users SET ${updates.join(', ')} WHERE id = ?`;
    
    await executeQuery(query, values);
    return await User.findById(userId);
  }

  static async addLoyaltyPoints(userId, amount) {
    const pointsToAdd = Math.floor(amount * 0.1); // 10% of amount as points
    
    const query = `
      UPDATE users 
      SET loyalty_points = loyalty_points + ?, 
          total_spent = total_spent + ?
      WHERE id = ?
    `;
    
    await executeQuery(query, [pointsToAdd, amount, userId]);
  }

  static async getArtists() {
    const query = `
      SELECT u.*, 
             GROUP_CONCAT(DISTINCT s.name) as services,
             AVG(r.rating) as avg_rating,
             COUNT(DISTINCT r.id) as review_count
      FROM users u
      LEFT JOIN service_artists sa ON u.id = sa.artist_id
      LEFT JOIN services s ON sa.service_id = s.id
      LEFT JOIN reviews r ON u.id = r.artist_id
      WHERE u.role = 'artist' AND u.is_active = TRUE
      GROUP BY u.id
    `;
    
    return await executeQuery(query);
  }

  static async getArtistAvailability(artistId, date) {
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    
    const query = `
      SELECT * FROM artist_availability 
      WHERE artist_id = ? AND day_of_week = ? AND is_available = TRUE
    `;
    
    return await executeQuery(query, [artistId, dayOfWeek]);
  }
}

export default User;