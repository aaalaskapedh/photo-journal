const  express = require('express');
const postModel = require('./models/postModel');
const multer = require('multer');
const uploadFile = require('./services/storage.services')
const cors = require('cors')

const upload = multer({ storage: multer.memoryStorage() });
const app = express();

app.use(express.json());
app.use(cors());


app.post('/upload', upload.single('img'), async (req, res) => {

    console.log(req.body);
    console.log(req.file);

    const result = await uploadFile(req.file.buffer)

    const post = await postModel.create({

        img: result.url,
        caption: req.body.caption

    })

    return res.status(201).json({
        success: true,
        message: "Post Uploaded Successfully",
        post
    })

})


app.get('/gallery', async (req, res) => {

    const posts = await postModel.find()

    return res.status(200).json({

        success: true,
        messageL: "Posts fetched successfully",
        posts

    })

})

module.exports = app;