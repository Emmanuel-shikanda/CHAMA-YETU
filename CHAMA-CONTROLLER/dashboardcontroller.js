//imports

let crypto= require('crypto');

let chamaMember = require('../model/chamaMemberModel');

//import-chama

let chama = require('../model/chamaModel');

let {routerProtection,checkUser} = require('../middleware/routerprotection');


let {sendingWelcomeEmail,sendingResetEmail,sendingCreateChamaEmail} = require('../utils/emails');


module.exports.dashboard_get= async function(req,res){

try{
// logged-in-user
  let userId = res.locals.user._id;

  //logged-in-user

  let chamas = await chama.find({
    $or:[
        {createdBy:userId},
        {chairman:userId}
    ]
  });



return res.render('dashboard',{
    user:res.locals.user,
    chamas:chamas,
    error:null

});

}
catch(err){

  console.log(err);

  return res.status(500).render('dashboard',{
     user:res.locals.user,
     chamas:[],
     error:'unable to load your dashboard'

  })


}


}



module.exports.dashboard_post=async function(req,res){

  console.log('dashboard-post-reached');
    try{

let {
  chamaName,
  type,
  contributionAmount,
  frequency,
  maxMembers,
  startDate,
  maxSlotsPerMember,
  payoutOrder,
  description
}=req.body

console.log(req.body);

//generating the join code

let joinCode = crypto.randomBytes(3).toString('hex').toUpperCase();

//logged-in-user

let userId = res.locals.user._id;

//check if user uploaded image

console.log(req.file)

let coverImage = req.file ? '/uploads/chamaCovers/' + req.file.filename : null;


//chama-data

let chamaData = {
  chamaName,
  type,
  contributionAmount,
  frequency,
  maxMembers,
  startDate,
  maxSlotsPerMember,
  payoutOrder,
  description,
  joinCode,
  createdBy:userId,
  chairman:userId,
  coverImage:coverImage
}

let newChama = new chama(chamaData);

await newChama.save();

await chamaMember.create({
user:userId,
chama:newChama._id,
status:'active',
memberNumber:1
})

await sendingCreateChamaEmail(
  res.locals.user.email,
  res.locals.user.fullname,
  newChama.chamaName,
  newChama.createdAt                        
)

return res.redirect('/manager/' + newChama._id);

}
catch(err){

console.log(err)

let userId = res.locals.user._id;

  //logged-in-user

  let chamas = await chama.find({
    $or:[
        {createdBy:userId},
        {chairman:userId}
    ]
  });



return res.status(500).render('dashboard',{
    user:res.locals.user,
    chamas:chamas,
    error:'chama creaion failed please check tour details again'

});


}


}








