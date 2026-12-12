
let User = require('../model/user');

let jwt = require('jsonwebtoken');

let notificationModel = require('../model/notificationsModule')



function routerProtection(req,res,next){

let token = req.cookies.jwt;

if(!token){
return res.redirect('/login')

}

jwt.verify(token,'my-chama-secret',function(err,decodeToken){

if(err){
return res.redirect('login')
}

next();
})




}


function checkUser(req,res,next){

let token = req.cookies.jwt;

if(token){

jwt.verify(token,"my-chama-secret", async  function(err,decodeToken){

    if(err){
  
    console.log(err.message)
    res.locals.user = null;
    next()

    }
else{

    let user =await User.findById(decodeToken.id);

    res.locals.unreadCount=await notificationModel.countDocuments({
        recipient:user._id,
        isRead:false,
        $or:[
          {chama:req.params.id},
          {chama:{$exists:false}}

        ]
    })

    res.locals.user = user;

    next();


}




})




}
else{

res.locals.user=null;
next()

}




}


module.exports= {routerProtection,checkUser};








































