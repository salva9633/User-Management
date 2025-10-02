
const adminSchema = require('../model/adminModel')
const bcrypt = require('bcrypt')
const userModel = require('../model/userModel')

const loadLogin = async (req,res)=>{
    res.render('admin/adminLogin')
}

const login = async (req,res)=>{  
    try {
        const{email,password} = req.body

        const admin = await adminSchema.findOne({email})
        if(!admin) {
            return res.render('admin/adminLogin',{message:"Admin doesn't exist"})
        }
            
        const isMatch = await bcrypt.compare(password,admin.password)

        if(!isMatch){
            return res.render('admin/adminLogin',{message:'Incorrect password'})
        }

        req.session.admin=true
        res.redirect('/admin/dashboard')

    } catch (error) {
        console.log(error)
        console.log(password)
        res.send('Helloooo')
    }
}

const loadDashboard = async (req,res)=>{
    const admin = req.session.admin
    if(!admin) res.redirect('/admin/adminLogin')

        // res.render('admin/dashboard')
//Newly added to display data's from database but not working
        try {
            const users = await userModel.find(); // Fetch users from MongoDB
            res.render('admin/dashboard', { users }); // Pass user data to HBS file
          } catch (err) {
            console.error(err);
            res.status(500).send('Server Error');
          }     
        
}

const editUser = async (req,res)=>{
    try {
        const {email,username,id} = req.body


    const user = await userModel.findOneAndUpdate({_id:id,},
        {$set:{email,username}})

        const allUsers = await userModel.find({});

        res.redirect('/admin/dashboard')

    } catch (error) {
        console.log(error)
    }

}

const deleteUser = async (req,res)=>{
    try {
        
        const {id} = req.params
        
        const user = await userModel.findOneAndDelete({_id:id})
        res.redirect('/admin/dashboard')

    } catch (error) {
        console.log(error)
    }
}

const addUser = async (req,res)=>{
    try {
        const {email,password,username} = req.body

        const user = await userModel.findOne({email});
        if(user)res.redirect('/admin/dashboard')
        
        const hashedPassword = await bcrypt.hash(password,10)

        const newUser = new userModel({
            email,
            password:hashedPassword,
            username
        })

        await newUser.save()

        res.redirect('/admin/dashboard')
    } catch (error) {
        console.log(error)
    }

}

const logout = async (req,res)=>{
    res.set('Cache-Control','no-store')
    req.session.destroy()
    res.redirect('/admin/login')
}

const searchUser = async (req,res)=>{
   try {
    const admin = req.session.admin  
    const {query} = req.query


    const users = await userModel.find({email:{$regex: query }})

    res.render('admin/dashboard',{users,admin,query})

   } catch (error) {
    console.log(error)
   }
}

module.exports = {
    loadLogin,
    login,
    loadDashboard,
    editUser,
    deleteUser,
    addUser,
    logout,
    searchUser
}     

 

