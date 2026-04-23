const monogoose = require("mongoose")

const postschema = new monogoose.Schema({
    image:String,
    caption :String
})


const postmodel = monogoose.model("post",postschema)
module.exports = postmodel