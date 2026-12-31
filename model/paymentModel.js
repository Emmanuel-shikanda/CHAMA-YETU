let mongoose = require('mongoose');

let paymentSchema = new mongoose.Schema({
    contribution:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'contributions',
        required:true
    },
    member:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'members',
        required:true
    },
    amount:{
        type:Number,
        required:true,
        min:1
    },
    phoneNumber:{
type:String,
required:true
    },
    checkoutRequestID:{
        type:String,
        unique:true,
        sparse:true,
    },
    originatorConversationID:{
        type:String,
        default:null
    },
    conversationID:{
        type:String,
        default:null
    },
    mpesaReceiptNumber:{
    type:String,
    default:null
},
reversalReceiptNumber:{
    type:String,
    default:null
},
    status:{
        type:String,
        enum:['pending','processing','success','failed','reversed'],
        default:'pending'
    },
    resultDescription:{
        type:String,
        default:null
    }


},
{timestamps:true}
);

let paymentModel = mongoose.model('payments',paymentSchema);

module.exports = paymentModel;

























