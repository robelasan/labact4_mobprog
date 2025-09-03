const mongoose = require('mongoose');

const connectDB = async () => {
    //Connect MongoDB at default port 27017.
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        // const conn = await mongoose.connect(process.env.MONGO_URI, {
        //     useNewUrlParser: true,
        //     useUnifiledTopology: true,
        //}
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1); //Exit with failure
    }
};

module.exports = connectDB;