const express = require("express")
const multer = require("multer")
const uploadfile = require("./services/storage.service")
const postmodel = require("./model/post.model")
const cors = require("cors")
const app = express()
const upload = multer({  storage: multer.memoryStorage()   })
app.use(cors())
app.use(express.json());

app.post('/create-post', upload.single('image') , async(req,res) => {

    console.log(req.body);
    console.log(req.file);
    const result = await uploadfile(req.file.buffer);
    const post = await postmodel.create({
    image: result.url,
    caption: req.body.caption
     })
    console.log(result);
 return res.status(201).json({
    message :"post create ",
    post
 })
});


app.get("/posts",async (req,res)=> {
    const posts = await postmodel.find()


    return res.status(200).json({
        message:"post fetch successfully",
        posts
    })
})

module.exports=app ;