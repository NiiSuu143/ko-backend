const express = require("express");
const app = express();
const {sequelize, connectDB} = require("./config/db.js");
const dotenv = require("dotenv");

dotenv.config();


console.log("db username : ", process.env.DB_USERNAME);
console.log("db schema name : ", process.env.DB_NAME);
console.log("db password : ", process.env.DB_PASSWORD);

async function startApp() {
    console.log('\n--- Starting Database Connection Test ---');

    // A. Connect to MySQL
    await connectDB(); // This runs the connection test from database.js

    // B. Synchronize Models (Creates the table if it doesn't exist)
    try {
        // { force: false } means: Create the table only if it doesn't exist.
        // This is safe for testing and production.
        await sequelize.sync({ force: false });
        console.log('\nDatabase and ALL tables synced successfully (User table should now exist in auth_db).')

    } catch (error) {
        console.error('FAILED to synchronize models/tables:', error.message);
        process.exit(1); 
    }

    console.log('\n--- Test Complete: Connection and Sync Successful! ---');
}

// 3. Execute the function
startApp();

app.listen(3000, function() {
    console.log("Server started on port 3000");
})

