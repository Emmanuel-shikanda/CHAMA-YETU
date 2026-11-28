

let {supportRequestEmailTemplate, sendingResetEmail, sendingSupportEmail} = require('../utils/emails');

let Users = require('../model/user');

let crypto = require('crypto');


module.exports.support_get  = async function(req,res){

    res.render('support')

}

module.exports.support_post  = async function(req,res){

    try{
    //ticket-id
    let ticketId = crypto.randomBytes(5).toString('hex').toUpperCase();

    //user-inputs
    let {name,phone,chamaName,category,message} = req.body;

    console.log(name)

    let submittedAt = new Date().toLocaleString('en-KE',{
    timeZone:'Africa/Nairobi',
    dateStyle:'full',
    timeStyle:'short'
    })

    await sendingSupportEmail(name, phone, chamaName, category, message, ticketId, submittedAt);

    res.render('support',{
    success:'your support request has been submitted successfully',
    error:null,
    ticketId:ticketId
    })

}catch(err){

console.log(err);

res.status(500).render('support',{
    error:'something-went-wrong pliz try again'
})

}



}





































