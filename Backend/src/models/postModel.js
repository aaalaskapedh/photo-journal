const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({

    img: {
        type: String,
        required: true
    },

    caption: {
        type: String,
        required: true
    }

})

const postModel = mongoose.model('gallery', postSchema);

module.exports = postModel;