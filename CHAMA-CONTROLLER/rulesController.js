let chamaModel = require('../model/chamaModel')

let members = require('../model/chamaMemberModel');



module.exports.rules_get= async function(req,res){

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

if(selectedChama.chairman._id.toString() !== res.locals.user._id.toString()){
return res.status(403).send('Access denied');
}



return res.status(200).render('rules',{
     user:res.locals.user,
     chama:selectedChama,
     totalmembers:totalmembers,
     error:null
    })


}
catch(err){

console.log(err)

return res.redirect('/manager/'+ req.params.id)

}







}


module.exports.rules_post= async function(req,res){















}
















































