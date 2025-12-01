const express = require('express')
const { addWishlistController, getWishlistController, deleteWishlistController } = require('../Controllers/wishlistController')
const { addToCartController, getCartController, deleteCartController, cartClearController } = require('../Controllers/cartController')
const { registerUserController, loginController } = require('../Controllers/userController')
const JwtMiddleware = require('../Middleware/JwtMiddleware')

const router = new express.Router()
router.post('/register',registerUserController)
router.post('/login',loginController)
router.post('/add-wishlist',JwtMiddleware,addWishlistController)
router.get('/get-wishlist',JwtMiddleware,getWishlistController)
router.delete('/delete-wishlist/:id',JwtMiddleware,deleteWishlistController)
router.post('/add-cart',JwtMiddleware,addToCartController)
router.get('/get-cart',JwtMiddleware,getCartController)
router.delete('/delete-cart/:id',JwtMiddleware,deleteCartController)
router.delete('/empty-cart',JwtMiddleware,cartClearController)


module.exports = router