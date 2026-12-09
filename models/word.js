let mongoose = require('mongoose');


let wordSchema = new mongoose.Schema({
    word: String,
    type: String,
    category: String,
    photo: String,
    userId: mongoose.Schema.Types.ObjectId
})

let Word = mongoose.model("Word", wordSchema)
module.exports = Word