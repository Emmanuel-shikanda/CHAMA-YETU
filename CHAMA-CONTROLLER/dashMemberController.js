let chamaModel = require('../model/chamaModel');

let chamaMemberModel = require('../model/chamaMemberModel');





module.exports.dashMemebr_get= async function(req,res){

let selectedChama =  await chamaModel.findById(req.params.id);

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




res.render('memberDash',{
    user:res.locals.user,
    chama:selectedChama,
    firstName: res.locals.user.fullname,
    chamaName: selectedChama.chamaName,
    chamaPhoto: selectedChama.coverImage,
    totalMembers:totalMembers,
    portal:'member'
})


}