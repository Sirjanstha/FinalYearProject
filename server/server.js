
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes)

// Test route
app.get("/", (req, res) => {
    res.send("Welcome to SkillBridge API!");
});

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "SkillBridge server is running!"
    });
});

// Connect database and start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, "127.0.0.1", () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
