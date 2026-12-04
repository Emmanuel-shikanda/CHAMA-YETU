
const chamaModel = require('../model/chamaModel');





module.exports.dashboard_get = async function(req, res) {

    try {

        let chamaId = req.params.id;

        let selectedChama = await chamaModel.findById(chamaId);

        if(!selectedChama) {
            return res.status(404).send('chama-not-found');
        }

        return res.status(200).render('members', {
            user: res.locals.user,
            chama: selectedChama
        });

    }
    catch(err) {

        console.log(err);

        return res.status(500).send('Unable to load members page');

    }

};


module.exports.dashboard_post=async function(req,res){


}









































































































































