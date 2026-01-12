
const { Sequelize, DataTypes } = require('sequelize');

// Replace with your actual database credentials
const sequelize = new Sequelize('process.env.DB_NAME', 'process.env.DB_USERNAME', 'process.env.DB_PASSWORD', {
    host: 'localhost',
    dialect: 'mysql'
});

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING, // Store the HASHED password
        allowNull: false
    }
}, {
    // Other model options
});

module.exports = { sequelize, User };