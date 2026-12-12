
// Suggested subject: You’re in! Your request to join ${chamaName} has been approved
const {welcomeEmailTemplate,resetEmailTemplate,supportRequestEmailTemplate,chamaCreatedEmailTemplate,chamaApprovedEmailTemplate} = require('../utils/emailMessages');

//IMPORT ENV

require('dotenv').config();

//resend object
const {Resend} = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);



async function sendingWelcomeEmail(email,username){

try{
const {data,error} = await resend.emails.send({
   from:'CHAMA-YETU <onboarding@resend.dev>',
   to:email,
   subject: "WELCOME TO CHAMA-YETU",
   html:welcomeEmailTemplate(username)

});

if(error){
console.log('welcome email failed ',error)
return false;
}

console.log(`Welcome email send ${data.id}`)
return true;

}
catch(err){

console.log('Email sending error: ', err)
return false;

}

}

async function sendingResetEmail(email,username,resetlink){

try{

   const {data,error} = await resend.emails.send({
   from:'CHAMA-YETU <onboarding@resend.dev>',
   to:email,
   subject:'RESET YOUR CHAMA PASSWORD',
   html:resetEmailTemplate(username,resetlink)
   })

   if(error){
   console.log('email not sent')
   return false;
   }

   console.log('email sent');
   return true;

}
catch(err){
console.log('reset email error');
return false;
}


}

async function sendingSupportEmail(name,phone,chamaName,category,message,ticketId,submittedAt){

try{
 const {data,error} = await resend.emails.send({
from:'CHAMA-YETU <onboarding@resend.dev>',
to:'shikandemmanuel@gmail.com',
subject:`support request - ${category}`,
html:supportRequestEmailTemplate(name, phone, chamaName, category, message, ticketId, submittedAt) 

 })

 if(error){
 console.log('support email failed ',error)
 return false;
 }

 console.log(`Support email sent ${data.id}`)
 return true;
}
catch(err)  {
console.log('support email sending error: ',err)
return false;

}

}



async function sendingCreateChamaEmail(email,name,chamaName,createdAt){

try{
 const {data,error} = await resend.emails.send({
from:'CHAMA-YETU <onboarding@resend.dev>',
to:email,
subject:` your  ${chamaName} has been created`,
html:chamaCreatedEmailTemplate(name,chamaName,createdAt) 
})

if(error){
console.log('email not sent');
return false
}

console.log('email sent')
return true

}
 catch(err){
      console.log('chama creation email failed ',err);
      return false
   }


}

async function sendingchamaApprovedEmail(email,name,chamaName,approvedAt){

try{

   const{data,error} = await resend.emails.send({
   
   from: 'CHAMA-YETU <onboarding@resend.dev>',
   to:email,
   subject:`you're in! Your request to join ${chamaName} as been approved`,
   html:chamaApprovedEmailTemplate(name,chamaName,approvedAt)
   })
if(error){
   console.log('sending approval email failed',error);
   return false;
}

console.log(`approval email sent ${data.id}`)
return true;



}
catch(err){

console.log(`approval email sending error ${err}`)

return false;


}


}











module.exports={
   sendingWelcomeEmail,
   sendingResetEmail,
   sendingSupportEmail,
   sendingCreateChamaEmail,
   sendingchamaApprovedEmail
};

























