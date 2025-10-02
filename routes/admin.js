const express = require('express')
const router = express.Router()
const adminController = require('../controller/adminController')
const adminAuth = require('../middleware/adminAuth')

router.get('/login',adminAuth.isLogin,adminController.loadLogin)//Loads the login page
router.post('/login',adminController.login)//verifies the admin
router.get('/dashboard',adminAuth.checkSession,adminController.loadDashboard)//Loads the dashboard
router.post('/edit-user',adminAuth.checkSession,adminController.editUser)//Edits the user
router.get('/delete-user/:id',adminAuth.checkSession,adminController.deleteUser)//Deletes the user
router.post( '/add-user',adminAuth.checkSession,adminController.addUser)//Adds the user
router.get('/logout',adminAuth.checkSession,adminController.logout)//Admin logout
router.get('/search-user',adminAuth.checkSession,adminController.searchUser)//regex searching 

module.exports=router