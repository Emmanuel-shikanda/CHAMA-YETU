let chamaModel = require('../model/chamaModel');

let members= require('../model/chamaMemberModel');

let cycleModel = require('../model/cycleModel')




module.exports.chama_get  = async  function(req,res){

try{

let chamaId = req.params.id;

let selectedChama  = await chamaModel.findById(chamaId);

let pendingMembers = await members.countDocuments({
  chama:req.params.id,
  status:'pending'
})

let registeredMembers = await members.countDocuments({
  chama:chamaId
})

let activeCycle = await  cycleModel.findOne({
  chama:chamaId,
  status:'active'
})
.populate({
  path:'rounds.member',
  populate:{
    path:'user',
    select:'fullname'
  }
})

let nextRound = null;

if(activeCycle){
  nextRound = activeCycle.rounds.find(function(round){
    return round.status === 'upcoming' && round.member;
  });

  if(!nextRound){
    nextRound = activeCycle.rounds.find(function(round){
      return round.status === 'current' && round.member;
    })
  }

}


 let totalMembers = await members.countDocuments({
    chama:chamaId,
    status:'active'
   })



if(!selectedChama){
return res.status(404).render('dash',{
error:'chama not found'
})

}

return res.render('manager',{
user:res.locals.user,
chama:selectedChama,
totalMembers:totalMembers,
pendingMembers:pendingMembers,
activeCycle:activeCycle,
registeredMembers:registeredMembers,
nextRound:nextRound
})

}
catch(err){

console.log(err);

let userId = res.locals.user._id;

  //logged-in-user

  let chamas = await chamaModel.find({
    $or:[
        {createdBy:userId},
        {chairman:userId}
    ]
  });


return res.status(500).render('dashboard',{
    user:res.locals.user,
    chama:chamas,
    error:'chama creaion failed please check tour details again'

});



}


}




module.exports.portal_get=async function(req,res){

  try{
    //get the ids
   let chamaId = req.params.id;
   let userId = res.locals.user._id;

   //get particular chama

   let selectedChama = await chamaModel.findById(chamaId);

     if(!selectedChama){
return res.status(404).send('chama not found')
   }
   //memebers in addidtion

    let totalMembers = await members.countDocuments({
    chama:chamaId,
    status:'active'
   })
  

 

   //check if is a memeber 

   let ismember = await members.findOne({
    user:userId,
    chama:chamaId,
    status:'active'
   })

   if(!ismember){
    return res.status(403).send('you are not an active member')
   }

   // chack if they are a chairman

   let isChairman = String(selectedChama.chairman)===String(userId);

 let memberDashboardUrl = '/dashMember/' + chamaId + '/memberPortal/' + ismember._id;

if(isChairman){
    return res.render('portalSwitcher',{
        user:res.locals.user,
        chama:selectedChama,
        totalMembers:totalMembers,
        memberDashboardUrl:memberDashboardUrl,
        portal:'chairman'
    });
}

// Ordinary member goes directly to Member Dashboard

return res.redirect(memberDashboardUrl);

  }
catch(err){

console.log(err);
return res.status(500).send('unable to open chama portal')


}


}
















