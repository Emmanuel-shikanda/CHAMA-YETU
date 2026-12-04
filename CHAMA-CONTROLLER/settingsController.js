let chamaModel = require('../model/chamaModel')

let members = require('../model/chamaMemberModel');

let fs = require('fs');

let path = require('path');



module.exports.settings_get=async function(req,res){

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



return res.status(200).render('settings',{
     user:res.locals.user,
     chama:selectedChama,
     totalmembers:totalmembers,
     success:req.query.success,
     error:req.query.error
    })


}
catch(err){

console.log(err)

return res.redirect('/manager/'+ req.params.id)

}


}




module.exports.settings_post=async function(req,res){

try{

    let chamaId = req.params.id;

    let selectedChama = await chamaModel.findById(chamaId);

    if(!selectedChama){
   return res.redirect('/manager/'+ chamaId + '/settings?error=chama not found');
    }

    //if-logged-in-user-is-a-chairman

    if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){

  return res.redirect('/manager/'+ chamaId + '/settings?error=access-denied');

    }

    let name = req.body.name.trim();


    let namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

    if(name.length <3 || name.lenghth < 50 ){
   return res.redirect('/manager/'+ chamaId + '/settings?error=invalid-name');

    }

    if(!namePattern.test(name) ){
   return res.redirect('/manager/'+ chamaId + '/settings?error=invalid-name-format');
    }

    //remember previous path

let oldImage =  selectedChama.coverImage;


    if(req.file){
selectedChama.coverImage='/uploads/chamaCovers/'+ req.file.filename;
    }

    selectedChama.chamaName = name;

    selectedChama.description =req.body.description;

    await selectedChama.save();

//delete previous file


if (req.file && oldImage && oldImage.startsWith('/uploads/chamaCovers/')) {

    let oldImagePath = path.join(
        __dirname,
        '../public',
        oldImage.replace(/^\//, '')
    );

    fs.unlink(oldImagePath, function(err) {
        if (err) {
            console.log('Old image deletion failed:', err);
        }
    });

}



return res.redirect('/manager/'+ chamaId +'/settings?success=changes-saved')

}

catch(err){

console.log(err);

return res.redirect('/manager/'+ chamaId +'/settings?error=save-failed')






}












}
































