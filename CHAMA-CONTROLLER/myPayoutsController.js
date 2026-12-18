let User = require('../model/user');

let chamaModel = require('../model/chamaModel');


const chamaMemberModel = require('../model/chamaMemberModel');



module.exports.myPayouts_get = async function(req,res){
try{

let chamaId = req.params.id;

let selectedChama = await chamaModel.findById(chamaId);

if(!selectedChama){
return res.status(404).send('chama-not-found')
}

//find-memebership

let memeberShip = await chamaMemberModel.findOne({
user:res.locals.user._id,
chama:req.params.id,
status:'active'
})

if(!memeberShip){
    return res.status(403).send('you are not an active member of this chama')
}



return res.status(200).render('payouts',{
     user:res.locals.user,
     chama:selectedChama,
     membership:memeberShip,
     error:null
    })


}
catch(err){

    console.log(err);

return res.status(500).send('errro occured');


}


}
