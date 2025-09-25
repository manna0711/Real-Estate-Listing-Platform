const mongoose = require('mongoose');

const dbCon = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        if (conn) {
            console.log("✅ Database connection successful");
            //console.log(`✅ Database connected: ${conn.connection.host}`);
        }
    } catch (error) {
        console.error(`❌ Database connection failed: ${error.message}`);
        process.exit(1); // Stop the server if DB connection fails
    }
};

module.exports = dbCon;