let chamaModel = require('../model/chamaModel');


module.exports.chama_get  = async  function(req,res){

try{

let chamaId = req.params.id;

let selectedChama  = await chamaModel.findById(chamaId);

if(!selectedChama){
return res.status(404).render('dash',{
error:'chama not found'
})

}

return res.render('manager',{
 user:res.locals.user,
 chama:selectedChama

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
















