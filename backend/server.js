import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import pkg from "pg";

const { Pool } = pkg;
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;


app.use(
  cors({
    origin: "http://localhost:5173", // URL вашего React приложения!!!!
    credentials: true,
  })
);
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "registration_db",
  password: process.env.DB_PASSWORD || "password",
  port: process.env.DB_PORT || 5432,
});

const createTable = async () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      middle_name VARCHAR(100),
      email VARCHAR(255) UNIQUE NOT NULL,
      phone VARCHAR(20),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  try {
    await pool.query(createTableQuery);
    console.log('Table "users" is ready');
  } catch (error) {
    console.error("Error creating table:", error);
  }
};

createTable();

app.post("/api/register", async (req, res) => {
  const { firstName, lastName, middleName, email, phone } = req.body;

  if (!firstName || !lastName || !email) {
    return res.status(400).json({
      error: "Обязательные поля: имя, фамилия и email",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: "Неверный формат email",
    });
  }

  const insertQuery = `
    INSERT INTO users (first_name, last_name, middle_name, email, phone)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, first_name, last_name, email, created_at
  `;

  try {
    const result = await pool.query(insertQuery, [
      firstName,
      lastName,
      middleName || null,
      email,
      phone || null,
    ]);

    const newUser = result.rows[0];

    res.status(201).json({
      message: "Пользователь успешно зарегистрирован",
      user: newUser,
    });
  } catch (error) {
    console.error("Database error:", error);

    if (error.code === "23505") {
      return res.status(400).json({
        error: "Пользователь с таким email уже существует",
      });
    }

    res.status(500).json({
      error: "Ошибка сервера при регистрации",
    });
  }
});

app.get("/api/users", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, first_name, last_name, middle_name, email, phone, created_at FROM users ORDER BY created_at DESC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Ошибка получения пользователей" });
  }
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT NOW()");
    res.json({ status: "OK", database: "Connected" });
  } catch (error) {
    res.status(500).json({ status: "ERROR", database: "Disconnected" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
