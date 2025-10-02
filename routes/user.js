const express = require('express')
const router = express.Router()
const userController = require('../controller/userController')
const auth = require('../middleware/auth')

//Login
router.get('/login',auth.isLogin,userController.loadLogin)
router.post('/login',userController.login)
//Register
router.get('/register',auth.isLogin,userController.loadRegister)
router.post('/register', userController.registerUser);

//Home
router.get('/home',auth.checkSession,userController.loadHome)

//Logout
router.post('/logout',auth.checkSession,userController.logout)

  module.exports = router