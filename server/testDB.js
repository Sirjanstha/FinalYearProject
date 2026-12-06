
require("dotenv").config();
const { MongoClient } = require("mongodb");

async function testConnection() {
    const client = new MongoClient(process.env.MONGO_URI);

    try {
        await client.connect();
        console.log("MongoDB connection successful!");

        await client.db("admin").command({ ping: 1 });
        console.log("MongoDB ping successful!");
    } catch (error) {
        console.log("Connection error:", error);
        console.log("Error code:", error.code);
    } finally {
        await client.close();
    }
}

testConnection();
