const { Timestamp } = require('mongodb');
let mongoose = require('mongoose');

let validator = require('validator');

let bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({

fullname:{
 type:String,
 required:[true,"please enter your full name"],
 minlength:[3,'full name must be 3 characters'],
 maxlength:[50,"full name is atmost 50"],
 trim:true,
 validate:{
    validator:function(value){
       return /^[a-zA-Z\s'-]+$/.test(value);
    },
    message:'Name only contains letters spaces hyphens and apostrophies'
 }
},

email:{
type:String,
required:true,
unique:true,
lowercase:true,
trim:true,
validate:{
    validator:function(value){
      return validator.isEmail(value) && value === value.toLowerCase();
    },
    message:"Enter valid email using lowercase letter only"

}
},

phonenumber:{
type:String,
required:true,
unique:true,
trim:true,
validate:{
    validator:function(value){
        return /^(?:\+254|254|0)[17]\d{8}$/ .test(value)
    },
    message:" enter valid kenyan mpesa number"
}
},

password:{
    type:String,
    required:[true,'pliz enter your password'],
    minlength:[8,"password must atleast be 8 characters"],
    validate:{
        validator:function(value){
        return  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(value)
        },
        message:"Password must contain uppercase, lowercase and a number"
    }
},

role:{
 type:String,
 default:'member',
 enum:['admin','member','manager']
},

resetPasswordToken:{
type:String,
default:null
},

resetPasswordExpires:{
    type:Date,
    default:null
},
profilePicture:{
    type:String,
    default:''
}


},


{timestampsimestamp:true})

userSchema.pre('save',async function(req,res){

    if(!this.isModified('password')){
   return;
    }


 this.password = await bcrypt.hash(this.password,12);

 console.log('ready to save user');


})

userSchema.post('save',async function(req,res){

    console.log('user saved')

})


userSchema.statics.login = async function(email,password){

    let user = await this.findOne({email:email});

    if(user){

    let check = await bcrypt.compare(password,user.password);

   if(check){

    return user;
    }

  throw Error('invalid password')
    }

throw Error("incorrect email")
    
}



const user = mongoose.model('user',userSchema);

module.exports = user;










































