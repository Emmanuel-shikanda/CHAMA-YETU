


let chamaModel = require('../model/chamaModel');

let chamaMemberModel = require('../model/chamaMemberModel');

let notificationModel = require('../model/notificationsModule')



module.exports.dashMemebr_get= async function(req,res){

let selectedChama =  await chamaModel.findById(req.params.id);

console.log('Selected Chama:', selectedChama);

console.log('Chama ID:', selectedChama._id);

if(!selectedChama){
 return res.redirect('/dashboard')
}




let membership = await chamaMemberModel.findOne({
_id:req.params.membershipId,
chama:req.params.id,
user:res.locals.user._id,
status:'active'
})

if(!membership){
 return res.redirect('/dashboard')
}

let totalMembers = await chamaMemberModel.countDocuments({
    chama:req.params.id,
    status:'active'
})

let announcements = await notificationModel.find({
chama:req.params.id,
recipient:res.locals.user._id,
audience:{$in:['member','both']},
isRead:false
})
.sort({createdAt:-1})
.limit(5);

console.log('CHAMA ID BEFORE RENDER:', selectedChama._id);
console.log('CHAMA OBJECT BEFORE RENDER:', selectedChama);

res.render('memberDash',{
    user:res.locals.user,
    chama:selectedChama,
    chamaId:selectedChama._id.toString(),
    firstName: res.locals.user.fullname,
    chamaName: selectedChama.chamaName,
    chamaPhoto: selectedChama.coverImage,
    totalMembers:totalMembers,
    membership:membership,
    announcements:announcements,
    portal:'member'
})


}