const cartProducts = require("../Model/CartModel");


exports.addToCartController = async (req,res) =>{
    console.log("Inside addToCartController");
    const {title,image,images,rating,price,discountPercentage} = req.body
    const UserId = req.userId

    try{
        const existingProduct = await cartProducts.findOne({title,UserId})
        if(existingProduct){
            res.status(401).json("Product already exist in Cart")
        }
        else{
            const finalImage = images?.length > 0 ? images[0] : image;
            const newCartItem = new cartProducts({title,image:finalImage,rating,price,discountPercentage,UserId})
            await newCartItem.save()
            res.status(200).json(newCartItem)
            console.log(newCartItem);
            
        }
    }
    catch(err){
        res.status(404).json(err)
        console.log(err);
        
    }
    
}

exports.getCartController = async (req,res) =>{
    console.log("Inside getCartController");
    const UserId = req.userId

    try{
        const Cart = await cartProducts.find({UserId})
        res.status(200).json(Cart)
    }
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    
}

exports.deleteCartController = async (req,res) =>{
    console.log("Inside deleteCartController");
    
    const {id} = req.params

    try{
        const deletedProduct = await cartProducts.findByIdAndDelete({_id:id})
        console.log(deletedProduct);
        res.status(200).json(deletedProduct)
        
    }
    catch(err){
        res.status(401).json(err)
    }
}

exports.cartClearController = async (req,res)=>{
    console.log("Inside cartClearController");
    const UserId = req.userId

    try{
        const deletedItem = await cartProducts.deleteMany({UserId})
        res.status(200).json(deletedItem)
    }
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    
}