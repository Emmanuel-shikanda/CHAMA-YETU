let chamaModel = require('../model/chamaModel');


module.exports=async function(req,res,next){

try{

let chamaId =req.params.id || req.query.chamaId;

if(!chamaId){
return next();

}

let chama = await chamaModel.findById(chamaId);

res.locals.chama  = chama

next()

}
catch(err){

    console.log('you are experiencing :'+err)
    next(err)


}















}


























