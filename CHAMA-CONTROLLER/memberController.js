
const chamaModel = require('../model/chamaModel');

let chamaMemberModel = require('../model/chamaMemberModel');

const {sendingchamaApprovedEmail} = require('../utils/emails');



module.exports.dashboard_get = async function(req, res) {

    try {

        let chamaId = req.params.id;

        let selectedChama = await chamaModel.findById(chamaId);

        if(!selectedChama) {
            return res.status(404).send('chama-not-found');
        }

//protect-the-servers

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()) {
    return res.status(403).send('Access denied');
}

        //retrive-all-membership-records,

        let allMembers = await chamaMemberModel.find({
            chama:chamaId
        }).populate('user');

    allMembers = allMembers.filter(function(member){
        return member.user !== null;
    })


        return res.status(200).render('members', {
            user: res.locals.user,
            chama: selectedChama,
            allMembers:allMembers,
            success:req.query.success,
            error:req.query.error
        });



    }
    catch(err) {

        console.log(err);

        return res.status(500).send('Unable to load members page');

    }

};


module.exports.dashboard_post=async function(req,res){


}


module.exports.approveMember_post = async function(req,res){
try{

let selectedChama = await chamaModel.findById(req.params.id);

if(!selectedChama){
    return res.status(404).send('chama not found')
}

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){

return res.status(403).send('access-denied')

}

let selectedMember = await chamaMemberModel.findOne({
     _id:req.params.memberId,
     chama:req.params.id,
     status:'pending'
}).populate('user')

if(!selectedMember){
    return res.redirect('/manager/'+req.params.id + '/members?error=member-not-found')
}

selectedMember.status = 'active';

let approvedAt = new Date().toLocaleString('en-KE',{
    day:'2-digit',
    month:'long',
    year:'numeric',
    hour:'2-digit',
    minute:'2-digit',
    hour12:true,
    timeZone:'Africa/Nairobi'
});

await selectedMember.save();


await sendingchamaApprovedEmail(
selectedMember.user.email,
selectedMember.user.fullname,
selectedChama.chamaName,
approvedAt
)


return res.redirect('/manager/'+req.params.id+'/members?success=member-approved')


}
catch(err){

console.log(err);

return res.redirect('/manager/'+req.params.id+'/members?error=server-error')

}


}

module.exports.denyMemeber_post = async function(req,res){

try{

let selectedChama = await chamaModel.findById(req.params.id);

if(!selectedChama){
 
return res.redirect('/manager/'+ req.params.id + '/members?error=chama-not-found');

}

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){

 return res.redirect('/manager/'+ req.params.id + '/members?error=denied-access');


}

console.log('chama Id ', req.params.id);

console.log('member Id ', req.params.memberId);

let selectedMember = await chamaMemberModel.findOne({
   _id:req.params.memberId,
   chama:req.params.id,
   status:'pending'
})

if(!selectedMember){
    return res.redirect('/manager/'+ req.params.id + '/members?error=member-not-found');
}

selectedMember.status='exited';

await selectedMember.save();

return res.redirect('/manager/'+ req.params.id + '/members?success=member-denied');


}
catch(err){


console.log(err);

return res.redirect('/manager/'+ req.params.id + '/members?error=server-error');

}



}

module.exports.deniedMembership_get = async function(req,res){


try{

let selectedMember = await chamaMemberModel.findOne({
_id:req.params.membershipId,
user:res.locals.user._id,
status:'exited'
}).populate('chama');

if(!selectedMember){
    return res.redirect('/dashboard')
}

return res.render('joinDeclined',{
    chama:selectedMember.chama,
     success:req.query.success,
     error:req.query.error

})



}
catch(err){

    console.log(err);

    return res.redirect('/dashboard')


}



}

module.exports.viewMembership_get = async function(req,res){
try{


    let selectedMember = await chamaMemberModel.findById(req.params.membershipId)
    .populate('user')
    .populate('chama')


    if(!selectedMember){
        return res.redirect(`/manager/${req.params.id}/members`)
        
    }

    if(selectedMember.chama._id.toString() !== req.params.id){
         return res.redirect(`/manager/${req.params.id}/members`)
         
    }

    if(selectedMember.chama.chairman._id.toString() !== res.locals.user._id.toString()){
         return res.redirect(`/manager/${req.params.id}/members`);
         
    }

    return res.render('viewMemberProfile',{
        selectedMember:selectedMember,
          success:req.query.success,
          error:req.query.error
    })


}
catch(err){

console.log(err);
 return res.redirect(`/manager/${req.params.id}/members`);

}

}

module.exports.suspendPost = async function(req,res){

try{

    let selectedChama = await chamaModel.findById(req.params.id);

    if(!selectedChama){
       return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=chama-not-found');
    }

    if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
           return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=Access-denied');
    }

    let selectedMember = await chamaMemberModel.findOne({
        _id:req.params.membershipId,
        chama:req.params.id,
        status:'active'
    })

    if(!selectedMember){
     return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=member-not-found');
    }

    selectedMember.status='suspended';

    await selectedMember.save()

    return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?success=member-suspended');


}
catch(err){

console.log(err);
      return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=server-error');

}

}

module.exports.reactivateMember = async function(req,res){

try{

let selectedChama = await chamaModel.findById(req.params.id);

if(!selectedChama){
    return res.redirect('/manager/' + req.params.id + '/viewMember/'+ req.params.membershipId+'?error=chama-not-found' )
}

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
           return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=Access-denied');
    }


let selectedMember = await chamaMemberModel.findOne({
        _id:req.params.membershipId,
        chama:req.params.id,
        status:'suspended'
    })

if(!selectedMember){
     return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=member-not-found');
    }


selectedMember.status='active';

await selectedMember.save();



 return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?success=member-reactivated');



}
catch(err){

console.log(err)
return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=server-error');


}

}

module.exports.suspended_get = async function(req,res){
try{

let selectedMember = await chamaMemberModel.findOne({
        _id:req.params.membershipId,
        chama:req.params.id,
        status:'suspended'
    }).populate(
        {
            path:'chama',
            populate:{
                path:'chairman'
            }
        }
    )

if(!selectedMember){
    return res.redirect('/dashboard')
}

return res.render('suspended',{
    user:res.locals.user,
    membership:selectedMember,
    chama:selectedMember.chama
})


}
catch(err){

return res.redirect('/dashboard')


}



}

module.exports.blockPost = async function(req,res){
try{

    let selectedChama = await chamaModel.findById(req.params.id);

    if(!selectedChama){
        '/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?success=chama-not-found'
    }

    if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
           return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=Access-denied');
    }

    let selectedMember = await chamaMemberModel.findOne({
        _id:req.params.membershipId,
        chama:req.params.id
    })

    if(!selectedMember){
     return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=member-not-found');
    
    }

    selectedMember.status='blocked';

    await selectedMember.save()


 
           return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?success=member-blocked');
    

}
catch(err){


 return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=server-error');
    

}
}

module.exports.unblockPost = async function(req,res){

try{

let selectedChama = await chamaModel.findById(req.params.id);

if(!selectedChama){
        '/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?success=chama-not-found'
    }

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
           return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=Access-denied');
    }

  let selectedMember = await chamaMemberModel.findOne({
        _id:req.params.membershipId,
        chama:req.params.id,
        status:'blocked'
    })

      if(!selectedMember){
     return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=member-not-found');
    
    }

    selectedMember.status='active';

    await selectedMember.save();

return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?success=member-unblocked');
    


}
catch(err){

 return res.redirect('/manager/' + req.params.id + '/viewMember/' + req.params.membershipId + '?error=server-error');


}


}



module.exports.blocked_get = async function(req,res){
try{

    let selectedMember = await chamaMemberModel.findOne({
    _id:req.params.membershipId,
    chama:req.params.id,
    user:res.locals.user._id,
    status:'blocked'
    }).populate({
        path:'chama',
        populate:{
        path:'chairman'
        }
    })

    if(!selectedMember){
        return res.redirect('/dashboard')
    }

return res.render('blocked',{
    user:res.locals.user,
    membership:selectedMember,
    chama:selectedMember.chama
})



}
catch(err){
console.log(err);

return res.redirect('/dashboard')


}

}





module.exports.fellowMembers = async function(req, res) {

    try {

        let chamaId = req.params.id;

        let selectedChama = await chamaModel.findById(chamaId).populate('chairman');

        if(!selectedChama) {
            return res.status(404).send('chama-not-found');
        }

let membership = await chamaMemberModel.findOne({
    chama:chamaId,
    user:res.locals.user._id,
    status:'active'
})

if(!membership){
    return res.status(403).send('you are not an active member of this chama')
}

        //retrive-all-membership-records,

        let allMembers = await chamaMemberModel.find({
            chama:chamaId,
            status:'active'
        }).populate('user');

    allMembers = allMembers.filter(function(member){
        return member.user !== null;
    })


        return res.status(200).render('fellowmembers', {
            user: res.locals.user,
            chama: selectedChama,
            members:allMembers,
            membership:membership,
            success:req.query.success,
            error:req.query.error
        });



    }
    catch(err) {

        console.log(err);

        return res.status(500).send('Unable to load members page');

    }

};






























































































































