
const checkSession = (req,res,next)=>{
    res.set('Cache-Control', 'no-store');
    if(req.session.admin){
        next()
    }else{
        res.redirect('/admin/login')
    }
}

const isLogin = (req,res,next)=>{
    res.set('Cache-Control', 'no-store');
    if(req.session.admin){
        res.redirect('/admin/dashboard')
    }else{
        next()
    }
}

module.exports = {checkSession,isLogin}