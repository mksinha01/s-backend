const monogoose = require("mongoose")

async function connectDB() {
    await monogoose.connect(process.env.MONGO_URI)
    console.log("db done");
    
}


module.exports = connectDB;