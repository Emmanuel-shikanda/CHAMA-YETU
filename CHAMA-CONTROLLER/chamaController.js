let chamaModel = require('../model/chamaModel');

let members= require('../model/chamaMemberModel')


module.exports.chama_get  = async  function(req,res){

try{

let chamaId = req.params.id;

let selectedChama  = await chamaModel.findById(chamaId);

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
 totalMembers:totalMembers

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

   //memebers in addidtion

    let totalMembers = await members.countDocuments({
    chama:chamaId,
    status:'active'
   })
  

   if(!selectedChama){
return res.status(404).send('chama not found')
   }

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

   if(isChairman){
return res.render('portalSwitcher',{
 user:res.locals.user,
 chama:selectedChama,
 totalMembers:totalMembers
})


   }

   //ordinary-memebr-no-portal-switcher

return res.send('memeber portal is coming');

  }
catch(err){

console.log(err);
return res.status(500).send('unable to open chama portal')


}


}
















