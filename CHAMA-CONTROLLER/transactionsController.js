let chamaModel = require('../model/chamaModel')

let members = require('../model/chamaMemberModel');





module.exports.transactions_get= async function(req,res){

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



return res.status(200).render('transactions',{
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

module.exports.membertransactions_get = async function(req,res){

try{

    let membership = await members.findOne({
     _id:req.params.membershipId,
     user:res.locals.user._id,
     chama:req.params.id,
     status:'active'
    })

    if(!membership){

        return res.redirect('/dashboard');
    }

let totalMembers = await members.countDocuments({
    chama:req.params.id,
    status:'active'
})



    res.render('memberTransactions',{
     chama:res.locals.chama,
     user:res.locals.user,
     membership:membership,
     totalmembers:totalMembers
    })



}
catch(err){

console.log('member transactions error:',err);

return res.redirect('/dashboard')


}




}






































