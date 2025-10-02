const userSchema = require('../model/userModel')
const bcrypt = require('bcrypt')


const registerUser = async (req,res)=>{
    try {
    const {email,password,username} = req.body
    const user = await userSchema.findOne({ email });
    if (user) {
      return res.render('user/register', { message: 'User already exists' });
    }

        const hashedPassword = await bcrypt.hash(password,10)    
        const newUser = new userSchema({
            email,
           password : hashedPassword,
           username
        })

        await newUser.save()
        res.render('user/login',{message:'User created'})
    } catch (error) {
        res.render('user/register',{message:'Something went wrong!!'})
    }
}

const login = async (req,res)=>{
    try {
        const{email,password} = req.body
        const user = await userSchema.findOne({email})
        if(!user)  return res.render('user/login',{message: "user doesn't exist"})

        const isMatch = await bcrypt.compare(password,user.password)   

        if(!isMatch) return res.render('user/login',{message: 'Incorrect password'})
               
        req.session.user = true;
            
        res.redirect('/user/home')
        
    } catch (error) {
        res.render('user/login',{message:'Something went wrong!'})
    }
}

const loadRegister = (req,res) =>{
    res.render('user/register')
}

const loadLogin = (req,res) =>{
    res.render('user/login')
}

const loadHome = (req,res) =>{
    res.render('user/home')
}

const logout = (req,res) =>{
    res.set('Cache-Control', 'no-store');
    req.session.destroy()
    res.redirect('/user/login')
}
module.exports= {
    registerUser,
    loadLogin,
    loadRegister,
    login,
    loadHome,
    logout
}

