let chamaModel = require('../model/chamaModel')

let members = require('../model/chamaMemberModel');

let notificationModel = require('../model/notificationsModule');

let mongoose = require('mongoose');


function getRelativeTime(date){

    let now = new Date();

    let notificationDate = new Date(date);

    let seconds = Math.floor((now-notificationDate)/1000);

    if(seconds<60){
   return 'just now';
    }

    //convert seconds to minutes 

    let minutes = Math.floor(seconds/60);

    if(minutes<60){
        return minutes +'minutes ago';
    }

    //convert minutes into hours

    let hours = Math.floor(minutes/60);

    if(hours<24){
        return hours +'hours ago';
    }

    let days = Math.floor(hours/24);

 if(days === 1){
        return 'yesterday';
    }

    return days +'days ago'

}






module.exports.notifications_get=async function(req,res){

try{
//find my chama

let selectedChama = await  chamaModel.findById(req.params.id).populate('chairman');

if(!selectedChama){
return res.status(404).send('chama-not-found');
}

let totalmembers = await members.countDocuments({
    chama:selectedChama._id,
    status:'active'
})

//url-protection




//storing-the-results

let sentNotifications = await notificationModel.aggregate([
{
    $match:{
        recipient:res.locals.user._id,
        $or:[
            {chama:selectedChama._id},
            {chama:{$exists:false}}
        ]
    }
},
{
$sort:{
    createdAt:-1
}

},

{
    $group:{
        _id:'$_id',
        title:{$first:'$title'},
        message:{$first:'$message'},
        category:{$first:'$category'},
        createdAt:{$first:'$createdAt'},
        isRead:{$first:'$isRead'},
        recipientCount:{$sum:1},

        readCount:{
            $sum:{
                $cond:[{$eq:['$isRead',true]},1,0]
            }
        },
        unreadCount:{
            $sum:{
                $cond:[{$eq:['$isRead',false]},1,0]
            }
        }

    }
},
{
$sort:{
    createdAt:-1
}

}


])



let formattedNotifications = sentNotifications.map(function(n){

    return{
notificationId:n._id,
type:n.category,
title:n.title,
text:n.message,
time:getRelativeTime(n.createdAt),
unread:!n.isRead,
recipientCount:n.recipientCount,
readCount:n.readCount,
unreadCount:n.unreadCount
}

})



return res.status(200).render('notifications',{
     user:res.locals.user,
     chama:selectedChama,
     totalmembers:totalmembers,
     notifications:formattedNotifications,
     unreadCount:formattedNotifications.filter(function(n){
        return n.unread;
     }).length,
    isAdmin: selectedChama.chairman._id.toString() === res.locals.user._id.toString(),
     success:req.query.success,
     error:req.query.error
    })


}
catch(err){

console.log(err)

return res.redirect('/manager/'+ req.params.id)

}


}

module.exports.notifications_post=async function (req,res){

let chamaId = req.params.id;

try{

let title = req.body.title;

let message=req.body.message;

let category = req.body.category;


if(

typeof title !== 'string'||
typeof message !== 'string'||
!title.trim()||
!message.trim()||
!category
){
return res.redirect('/manager/'+ chamaId +'/notification?error=empty-fields');

}

title=title.trim();

message=message.trim();

if(title.length   >  80  ||  message.length > 500){

return res.redirect('/manager/'+ chamaId +'/notification?error=send-failed');

}

if(!['announcement','contribution','payout','system'].includes(category)){
return res.redirect('/manager/'+ chamaId +'/notification?error=invalid-category');

}



let selectedChama = await chamaModel.findById(chamaId)

if(!selectedChama){

  return res.redirect('/manager?error=chama-not-found');

}

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
return res.redirect('/manager/'+ chamaId +'/notification?error=access-denied');
}

let chamaMembers =await members.find({
    chama:chamaId,
    status:'active'
})

if(chamaMembers.length === 0){

return res.redirect('/manager/'+ chamaId +'/notification?error=no-members');

}

let batchId = new mongoose.Types.ObjectId();

let notifications = chamaMembers.map(function(member){

    return{
    batchId:batchId,
    chama:chamaId,
    recipient:member.user,
    title:title,
    message:message,
    category:category
    }




});




await notificationModel.insertMany(notifications);

return res.redirect('/manager/'+ chamaId +'/notification?success=sent');

}
catch(err){

console.log(err);

return res.redirect('/manager/'+ chamaId +'/notification?error=send-failed');


}
    


}

module.exports.notifications_delete = async function(req,res){

    let chamaId = req.params.id;
    let notificationId = req.params.notificationId;
    

try{

    let selectedChama = await chamaModel.findById(chamaId);

    if(!selectedChama){
return res.status(404).send('chama-not-found');
    }

    //check-if-chairman

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
return res.status(403).send('acces-denied');
}

 await notificationModel.deleteMany({
    _id:notificationId,
    recipient:res.locals.user._id,
    $or:[
        {chama:chamaId},
        {chama:{$exists:false}}
    
    ]
});



return res.redirect('/manager/'+ chamaId +'/notification?success=deleted');


}
catch(err){

console.log(err);

return res.redirect('/manager/'+ chamaId +'/notification?error=delete-failed');

}


}

module.exports.markasread_post=async function(req,res){

 let chamaId = req.params.id;
 let notificationId = req.params.notificationId;
    
try{

let selectedChama = await chamaModel.findById(chamaId);

    if(!selectedChama){
return res.status(404).send('chama-not-found');
    }


await notificationModel.findOneAndUpdate(
    {
        _id:notificationId,
        recipient: res.locals.user._id,
        $or:[
            {chama:chamaId},
           {chama:{$exists:false}}
        ]
        },
    {
        $set: {
            isRead: true
        }
    }
);




return res.redirect('/manager/'+ chamaId +'/notification?success=marked-read');



}
catch(err){

console.log(err);

return res.redirect('/manager/'+ chamaId +'/notification?error=marking-failed');


}




}

module.exports.allread_post = async function(req,res){

let chamaId = req.params.id;

    try{

let selectedChama = await chamaModel.findById(chamaId);

  if(!selectedChama){
return res.status(404).send('chama-not-found');
    }


await notificationModel.updateMany(
    {
        recipient: res.locals.user._id,
        isRead: false,
        $or:[
            {chama:chamaId},
            {chama:{$exists:false}}

        ]
    },
    {
        $set: {
            isRead: true
        }
    }
);

let savedNotifications = await notificationModel.find({
    chama: chamaId
}).select('recipient isRead title');

console.log('Saved notifications:', savedNotifications);




return res.redirect('/manager/'+ chamaId +'/notification?success=marked-all-read');


}
    catch(err){

console.log(err);

return res.redirect('/manager/'+ chamaId +'/notification?error=marking-all-failed');



    }






}


















