let chamaModel = require('../model/chamaModel');


module.exports=async function(req,res,next){

try{

let chamaId =req.params.id || req.query.chamaId;


if(!chamaId){
return next();
}

let chama = await chamaModel.findById(chamaId);

if(!chama){

return res.status(400).send('chama not found')
}

res.locals.chama  = chama

next()

}
catch(err){

    console.log('you are experiencing :'+err)
    next(err)


}















}


























