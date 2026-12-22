let chamaMemberModel = require('../model/chamaMemberModel');

module.exports = async function (req,res,next){

try{

    let chama = res.locals.chama;
    let user = res.locals.user;

    if(!chama || !user){
        return res.status(403).send('Access denied')
    }

    let membership = await chamaMemberModel.findOne({
        chama:chama._id,
        user:user._id,
        status:'active'
    })

  
    if(!membership){
        return res.status(403).send('Access denied');
    }

next()
}
catch(err){
console.log(err)
return res.status(500).send('Unable to verify membership')

}

}



































































































































