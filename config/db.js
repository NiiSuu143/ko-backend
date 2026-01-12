// config/database.js
const { Sequelize } = require('sequelize');
const dotenv = require("dotenv");

dotenv.config();

// Create the Sequelize connection instance (the "client")
const sequelize = new Sequelize(
    process.env.DB_NAME,              // Database name
    process.env.DB_USERNAME,     // MySQL username
    process.env.DB_PASSWORD, // MySQL password
    {
        host: 'localhost',      // Database host (where MySQL is running)
        dialect: 'mysql',       // Specifies the database type
        logging: false,         // Set to true to see SQL queries in the console
    }
);

// Function to test the connection
async function connectDB() {
    try {
        await sequelize.authenticate();
        console.log('Connection to MySQL has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        // Exit the application if the connection fails
        process.exit(1); 
    }
}

module.exports = { sequelize, connectDB };