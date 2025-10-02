
const checkSession = (req,res,next)=>{
    res.set('Cache-Control', 'no-store');
    if(req.session.user){
        next()
    }else{
        res.redirect('/user/login')
    }
}

const isLogin = (req,res,next)=>{
    res.set('Cache-Control', 'no-store');
    if(req.session.user){
        res.redirect('/user/home')
    }else{
        next()
    }
}

module.exports = {checkSession,isLogin}