
let User = require("../model/user");

let {sendingWelcomeEmail,sendingResetEmail} = require('../utils/emails');

let crypto =  require('crypto')

let bcrypt = require('bcrypt');

//brings.env.files.here

require('dotenv').config()

//brings-resend-files-here

let {Resend} = require('resend');

let resend = new Resend(process.env.RESEND_API_KEY)


let jwt = require('jsonwebtoken');

let expireTime = 3 * 24 * 60 * 60;

let createToken = function(id){

    return jwt.sign({id:id},"my-chama-secret",{
    expiresIn:expireTime
    })

}



module.exports.register_get= function(req,res){

res.render('register');

}


module.exports.register_post= async function(req,res){

let {
 fullname,
 email,
 phonenumber,
 password,
 confirmpassword,
 terms
} = req.body



try{

// terms and condition
if(terms!=='on'){

return res.status(400).render('register',{
    error:'you must accept terms and conditions'
});
}



//password check
if(password !== confirmpassword){

   return res.status(400).render('register',{
     errorpassword:'password do not match'
    })
}


//create user 

let newUser = new User({
    fullname:fullname,
    email:email,
    phonenumber:phonenumber,
    password:password
})

console.log('trying-to-save-data')

await newUser.save();

try{
await sendingWelcomeEmail(email,fullname);
console.log('email-sent')
}catch(error){

console.log('error')
}

let token = createToken(newUser._id);

res.cookie('jwt',token,{
maxAge:expireTime*1000,
httpOnly:true

})




console.log("data-saved")

return res.redirect('/login')

}
catch(err){

    if(err.code === 11000){
 
    if(err.keyValue?.email){

   return res.status(400).render('register',{
    emailError:"Email used already exists"

   })

    }

    if(err.keyValue?.phonenumber){

   return res.status(400).render('register',{
    phoneError:"phone-number used already exists"

   })

    }


    if(err.name === 'ValidationError'){
     
        let errors={}

        for(let key in err.errors){
         errors[key]=err.errors[key].message

        }
       return res.status(400).render('register',{
        errors:errors
       })

    }

    res.status(500).render('register',{
       error:'something went wrong'
    })

}


}

}

module.exports.login_get=function(req,res){

res.render('login');

}


module.exports.login_post= async function(req,res){

 let {email,password,remember} = req.body;

 try{
console.log('started')
let userLogin = await User.login(email,password,remember);

let Token = createToken(userLogin._id);

res.cookie('jwt',Token,{
    httpOnly:true,
    maxAge:expireTime*1000
})

return res.redirect('/dashboard')


 }
catch(err){

   return res.status(400).render('login', {
        error: err.message
    });


}

}

module.exports.signout_post = async function(req,res){

    res.clearCookie('jwt',{
        httpOnly:true,
        path:'/'
    });
    
 return  res.redirect('/login');


}


module.exports.forgotpassword_get=function(req,res){

    res.render("forgotpassword")
}

module.exports.forgotpassword_post=async function(req,res){

    let {email} =req.body;

    try{
        //find-user
let forgettingUser = await User.findOne({email:email})

if(!forgettingUser){

    console.log('user.not.found')
return res.status(200).render('forgotpassword',{
    message:"If an account exists with that Email a password reset link will be sent"
})
}

//generate-token


let resetPasswordToken = crypto.randomBytes(32).toString('hex');

//generate-the-hashed-token

let hashedToken = crypto.createHash('sha256').update(resetPasswordToken).digest('hex');


//caculate-the-time-token-will-expire

let resetTokenExpires = Date.now() + 10 * 60 * 1000;

//save-token-in-databse

forgettingUser.resetPasswordToken = hashedToken;

//save-expiry-in-database

forgettingUser.resetPasswordExpires = resetTokenExpires;

//generate-reset-link

let resetLink =`${process.env.BASE_URL}/verify/${resetPasswordToken}`;

// save the changes
await forgettingUser.save();


//send-Email


//check-if-email-is-sentalso-send-email

let emailSent = await sendingResetEmail(forgettingUser.email,forgettingUser.fullname,resetLink);

if(!emailSent){

forgettingUser.resetPasswordToken=null;
forgettingUser.resetPasswordExpires=null;

await forgettingUser.save();

console.log('failed to send email')

return res.status(500).render('forgotpassword',{
message:"if an account exist with that email a password reset link has been sent"
})
}

//respond back to user

return res.status(200).render('forgotpassword',{
message:'If an account exist with the email a password reset link has been sent.'
})



}catch(err){

return res.status(500).render('forgotpassword',{
            error:'something went wrong please try again'
        })

    }



}


module.exports.verify_get= async function(req,res){
    try{

    //go for the token

    let token = req.params.token;

    //hash the token

    let hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    //identify-the-user-with-uniqe-token

    let foundUser = await User.findOne({resetPasswordToken:hashedToken});

    //error-handel-if-user-not-found

    if(!foundUser){
    res.clearCookie('resetToken')
return res.status(400).render('forgotpassword',{error:'invalid or expired password reset link'});
      }

    //check-if-user-token-is-expired

if(foundUser.resetPasswordExpires < Date.now()){
res.clearCookie('resetToken');
return res.status(400).render('forgotpassword',{
error:'password reset link has expired'
})
}

 res.cookie('resetToken',token ,{

    httpOnly:true,
    maxAge:10 * 60 * 1000,
    sameSite:'lax',
    secure:process.env.NODE_ENV === 'production'

 })



return res.status(200).redirect('/verify')

}
catch(err){

return res.status(500).render('forgotpassword',{
            error:'something went wrong please try again'
        })

}
}

module.exports.verify_page =  function(req,res){


    let token = req.cookies.resetToken;

    console.log('RESET-COOKIE-RECIVED:',token)

if(!token){

return res.redirect('/forgotpassword')
}

return res.render('verify')

}


module.exports.verify_post=async function(req,res){
try{
    //cookie-token
    let token =req.cookies.resetToken;
    let {password,confirmpassword}=req.body;

    //if-no-token-go-back
    if(!token){
  return res.redirect('/forgotpassword')

    }

    //hash-the-token

    let hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    //find-user-with-the-hashed-token

    let foundUser = await User.findOne({resetPasswordToken:hashedToken});

    //if-user-not-found-then-expired-link

if(!foundUser){
          res.clearCookie('resetToken');
return res.status(400).render('forgotpassword',{
error:'invalid or expired password reset link'
})

    }

//check-if-expired

if(foundUser.resetPasswordExpires<Date.now()){

    res.clearCookie('resetToken');

    return res.status(400).render('forgotpassword',{
   error:'your password link has expired please request another one'

    })

    }

if(password!==confirmpassword){

    return res.status(400).render('verify',{
   error:'password do not match'

    })

}
//save-the-passwords
foundUser.password=password;

//delete-the-tokens.

foundUser.resetPasswordToken=null;
foundUser.resetPasswordExpires=null;

//save-the=changes

await foundUser.save();

//delete-the-cookies

res.clearCookie('resetToken')

return res.status(200).redirect('/login')


}
catch(err){

    console.log(err);

return res.status(500).render('verify',{
error:'something went wrong please try again.'
    })
}

}






































