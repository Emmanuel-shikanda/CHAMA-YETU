let notificationModel = require('../model/notificationsModule');


module.exports=async function(req,res,next){

try{


    if (!res.locals.user || !res.locals.chama) {
        res.locals.unreadCount = 0;
        return next();
    }

    //check-logged in user - and chosen chama

let isMemberPage = 
    req.originalUrl.includes('/dashMember/')||
    req.originalUrl.includes('/member-notifications');

let count;

if(isMemberPage){

 count = await notificationModel.countDocuments({
    chama:res.locals.chama._id,
    recipient:res.locals.user._id,
    audience:{$in:['member','both']},
    isRead:false
});

}else{
 count = await notificationModel.countDocuments({
    chama:res.locals.chama._id,
    recipient:res.locals.user._id,
    audience:{$in:['chairman','both']},
    chairmanIsRead:false
});



}
    




res.locals.unreadCount=count;

next();

}
catch(err){

console.log('user unread notification error : '+ err);

res.locals.unreadCount=0;

next();

}



}
































