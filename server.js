const express = require("express");
const { sql, connectDB } = require("./config/db");

const app = express();
app.use(express.json());

// Connect DB
connectDB();

// Example route
app.get("/employees", async (req, res) => {
  try {
    const result = await sql.query`SELECT * FROM Employees`; 
    res.json(result.recordset);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// User CRUD routes
const userRoutes = require('./src/routes/userRoutes');
app.use('/api/users', userRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
