const chamaModel  = require('../model/chamaModel')

const chamaMemberModel = require('../model/chamaMemberModel')

module.exports.contributions_get=async function(req,res){

        try {
    
            let chamaId = req.params.id;
    
            let selectedChama = await chamaModel.findById(chamaId);

            console.log('arrived');
    
            if(!selectedChama) {
                return res.status(404).render('404');
            }
    
            return res.status(200).render('contributions', {
                user: res.locals.user,
                chama: selectedChama
            });
    
        }
        catch(err) {
    
            console.log(err);
    
            return res.status(500).send('Unable to load members page');
    
        }


}

module.exports.contributions_post=async function(req,res){








}

module.exports.membercontributions_get = async function(req,res){

try{

    let membership = await chamaMemberModel.findOne({
     _id:req.params.membershipId,
     user:res.locals.user._id,
     chama:req.params.id,
     status:"active"
    })

    if(!membership){
        return  res.redirect('/dashboard')
    }

res.render('contributionsMember',{
chama:res.locals.chama,
user:res.locals.user,
membership:membership
})

}
catch(err){

console.log('members contributions error:',err);

res.redirect('/dashboard')


}




}























