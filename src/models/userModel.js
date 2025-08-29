const db = require('../../config/db');

const User = {
  getAll: async () => {
    return await db.query('SELECT * FROM users');
  },
  getById: async (userId) => {
    return await db.query('SELECT * FROM users WHERE userId = ?', [userId]);
  },
  create: async (user) => {
    const sql = `INSERT INTO users (businessId, createdBy, userId, userPassword, userRole) VALUES (?, ?, ?, ?, ?)`;
    const params = [user.businessId, user.createdBy, user.userId, user.userPassword, user.userRole];
    return await db.query(sql, params);
  },
  update: async (userId, user) => {
    const sql = `UPDATE users SET updatedBy = ?, updatedAt = GETDATE(), userPassword = ?, previousPassword = ?, userRole = ? WHERE userId = ?`;
    const params = [user.updatedBy, user.userPassword, user.previousPassword, user.userRole, userId];
    return await db.query(sql, params);
  },
  delete: async (userId) => {
    return await db.query('DELETE FROM users WHERE userId = ?', [userId]);
  },
  deleteAll: async () => {
    return await db.query('DELETE FROM users');
  }
};

module.exports = User;
