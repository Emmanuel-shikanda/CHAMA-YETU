
let User = require('../model/user');

let jwt = require('jsonwebtoken');





async function routerProtection(req,res,next){
try{


let token = req.cookies.jwt;

if(!token){
return res.redirect('/login')

}

let decodeToken = jwt.verify(token,'my-chama-secret');

let user = await User.findById(decodeToken.id);

if(!user){
    res.clearCookie('jwt');
    return res.redirect('/login');
}

res.locals.user = user;
next()

}
catch(err){
    res.clearCookie('jwt');
    return res.redirect('/login')
}
}

function checkUser(req,res,next){

let token = req.cookies.jwt;

if(!token){
    res.locals.user=null;
    return next();

}

jwt.verify(token,'my-chama-secret', async function(err,decodeToken){

try{

if(err){
    res.clearCookie('jwt');
    res.locals.user=null;
    return next()
}

let user = await User.findById(decodeToken.id);

if(!user){
    res.clearCookie('jwt');
    res.locals.user=null;
    return next()
}

res.locals.user=user;
next();


}
catch(err){
console.log(err)

return next(err)

}



})



}







module.exports= {routerProtection,checkUser};








































