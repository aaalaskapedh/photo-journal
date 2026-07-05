const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({

    privateKey: "private_QgKKjHsOY+ult8qgORz7Po3tZ9o="

})

async function uploadFile(buffer) {

    const result = await imagekit.files.upload({
        file: buffer.toString('base64'),
        fileName: "image.jpg"
    })

    return result;

}

module.exports = uploadFile;