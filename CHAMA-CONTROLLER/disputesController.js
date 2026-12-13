let chamaModel = require('../model/chamaModel');







module.exports.disputes_get = async function(req,res){

try{

let selectedChama = await chamaModel.findById(req.params.id);

if(!selectedChama){
    return res.redirect('/dashboard')
}









return res.render('disputesPage',{
    user:res.locals.user,
    chama:selectedChama
})











}
catch(err){










}



}
