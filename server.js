const express = require('express')
const app = express();
const userRoutes = require('./routes/user')
const adminRoutes = require('./routes/admin')
const path = require('path')
const connectDB = require('./db/connectDB.js')
const session = require('express-session')
const nocache = require('nocache')


app.use(nocache()) 
app.use(session({
    secret:'key',
    resave:true,
    saveUninitialized:true,
    cookie:{
        maxAge:1000*60*60*24
    }
}))
app.set('views',path.join(__dirname,'views'));
app.set('view engine','hbs')
app.use(express.static('public'));
app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.get('/',(req,res)=>{
    if(req.session.user){
        return res.redirect('/user/home')
    }else if(req.session.admin){
        return res.redirect('/admin/dashboard')
    }else{
        return res.redirect('/user/home')
    }
})

app.use('/user',userRoutes)
app.use('/admin',adminRoutes)



connectDB();
app.listen(8080,()=>console.log('Running at port 8080'))