const mongoose = require('mongoose')

const cartSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    rating:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    discountPercentage:{
        type:String,
        required:true
    },
    UserId:{
        type:String,
        required:true
    }
})

const cartProducts = mongoose.model("cart",cartSchema)

module.exports = cartProducts