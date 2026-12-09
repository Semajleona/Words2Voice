let mongoose = require('mongoose');


let categorySchema = new mongoose.Schema({
    name: String,

    userId: mongoose.Schema.Types.ObjectId
})


let Category = mongoose.model("Category", categorySchema)
module.exports = Category