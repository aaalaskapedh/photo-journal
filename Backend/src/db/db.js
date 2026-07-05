const mongoose = require('mongoose');

async function connectDB() {

    try {

        await mongoose.connect('mongodb+srv://hncsdev_db_user:PNvpCd8xk18eQQFq@gallerycluster.a9xtgn0.mongodb.net/gallerydb')
        console.log('Connected to MongoDB');

    }
    catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }

}

module.exports = connectDB;