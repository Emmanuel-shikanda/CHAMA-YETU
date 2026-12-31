const chamaModel  = require('../model/chamaModel')

const chamaMemberModel = require('../model/chamaMemberModel')

const cyclemodel = require('../model/cycleModel');

const contributionModel = require('../model/contributionModel');

const paymentModel  = require('../model/paymentModel');

const mpesaService = require('./mpesaServices');
const { json } = require('express');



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

try{

    let membership = await chamaMemberModel.findOne({
        _id:req.body.membershipId,
        user:res.locals.user._id,
        chama:req.body.chamaId,
        status:'active'
    }) 

    if(!membership){
        return res.redirect('/dashMember/' + req.body.chamaId +'/memberPortal/'+ req.body.membershipId +'/contributions?error=invalid-membership')
    }

    let contribution = await contributionModel.findOne({
        _id:req.body.contributionId,
        chama:req.body.chamaId,
        member:membership._id
    });

     if(!contribution){
        return res.redirect('/dashMember/' + req.body.chamaId +'/memberPortal/'+ req.body.membershipId +'/contributions?error=contibution-not-found')
    }

    let amount = Number(req.body.amount);

    if(!Number.isFinite(amount) ||!Number.isInteger(amount) || amount < 1 || amount > contribution.balance){
        return res.redirect('/dashMember/' + req.body.chamaId +'/memberPortal/'+ req.body.membershipId +'/contributions?error=invalid-amount')
    }


  let phoneNumber = String(req.body.phone || '').replace(/\s+/g, '');

if(/^0[17][0-9]{8}$/.test(phoneNumber)){
    phoneNumber = '254' + phoneNumber.slice(1);
}
else if(/^\+254[17][0-9]{8}$/.test(phoneNumber)){
    phoneNumber = phoneNumber.slice(1);
}
else if(!/^254[17][0-9]{8}$/.test(phoneNumber)){
    return res.redirect('/dashMember/' + req.body.chamaId + '/memberPortal/' + req.body.membershipId + '/contributions?error=invalid-phone');
}

    let activeCycle = await cyclemodel.findOne({
        _id:contribution.cycle,
        chama:req.body.chamaId,
        status:'active',
        currentRound:contribution.roundNumber
    })

      if(!activeCycle){
        return res.redirect('/dashMember/' + req.body.chamaId +'/memberPortal/'+ req.body.membershipId +'/contributions?error=round-not-active')
    }

      if(req.body.paymentMethod !== 'mpesa'){
        return res.redirect('/dashMember/' + req.body.chamaId +'/memberPortal/'+ req.body.membershipId +'/contributions?error=invalid-payment-method')
    }

    let payment = await paymentModel.create({
        contribution:contribution._id,
        member:membership._id,
        amount:amount,
        phoneNumber:phoneNumber,
        status:'pending'
    })

    let stkResponse;

    try{
        stkResponse = await mpesaService.initiateSTKPush(
            phoneNumber,
            amount
        );
    }catch(err){
        console.log('STK PUSH ERROR:', err.response ? err.response.data : err.message);

payment.status = 'failed';

payment.resultDescription = err.response && err.response.data
   ?
   JSON.stringify(err.response.data)
   :err.message;

   await payment.save();

   return  res.redirect('/dashMember/' + req.body.chamaId +'/memberPortal/'+ req.body.membershipId +'/contributions?error=payment-request-falied')


    }

    if(!stkResponse.CheckoutRequestID){
        payment.status = 'failed';
        payment.resultDescription = stkResponse.ResponseDescription || 'STK Push request was rejected';
        await payment.save();

        return res.redirect('/dashMember/' + req.body.chamaId +'/memberPortal/'+ req.body.membershipId +'/contributions?error=payment-request-falied');

    }


payment.checkoutRequestID = stkResponse.CheckoutRequestID;

await payment.save();

  return res.redirect('/dashMember/' + req.body.chamaId +'/memberPortal/'+ req.body.membershipId +'/contributions?success=payment-prompt-sent')



}
catch(err){

 console.log('MPESA PAYMENT ERROR:', err.response ? err.response.data : err.message);
    return res.redirect('/dashboard?error=payment-request-failed');


}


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
 let activeCycle = await cyclemodel.findOne({
    chama:req.params.id,
    status:'active'
 })

 let memberContibutions = [];

 if(activeCycle){
    memberContibutions = await contributionModel.find({
        chama:req.params.id,
        cycle:activeCycle._id,
        member:membership._id
    }).sort({roundNumber:1})
 }

 let paymentHistory = await paymentModel.find({
    member:membership._id,
 }).populate('contribution','roundNumber')
 .sort({createdAt:-1})

 let totalRequired = 0;
 let totalPaid = 0;
 let totalBalance = 0;

 for(let contribution of  memberContibutions){
    totalRequired += contribution.amountDue;
    totalPaid += contribution.amountPaid;
    totalBalance += contribution.amountDue - contribution.amountPaid;
 }

 
 let currentContribution = null;

if(activeCycle && activeCycle.currentRound > 0){

    currentContribution = memberContibutions.find(function(contribution){
        return contribution.roundNumber === activeCycle.currentRound;
    })
}

let currentRoundContributions = [];

if(activeCycle && activeCycle.currentRound > 0){

    currentRoundContributions = await contributionModel.find({
        chama:req.params.id,
        cycle:activeCycle._id,
        roundNumber:activeCycle.currentRound
    })
}


let roundTotalPaid = 0;
let roundTotalDue = 0;

for(let contribution of currentRoundContributions){

    roundTotalPaid += contribution.amountPaid;

    roundTotalDue += contribution.amountDue;
}

let roundBalance = roundTotalDue - roundTotalPaid;

let roundProgress = roundTotalDue > 0
   ? Math.round((roundTotalPaid / roundTotalDue) * 100)
   : 0;


res.render('contributionsMember',{
chama:res.locals.chama,
user:res.locals.user,
membership:membership,
activeCycle : activeCycle,
memberContributions:memberContibutions,
paymentHistory:paymentHistory,
totalRequired:totalRequired,
totalPaid:totalPaid,
totalBalance:totalBalance,
currentContribution:currentContribution,
roundTotalPaid:roundTotalPaid,
roundTotalDue:roundTotalDue,
roundBalance:roundBalance,
roundProgress:roundProgress,
success:req.query.success || null,
error:req.query.error || null

})

}
catch(err){

console.log('members contributions error:',err);

res.redirect('/dashboard')


}




}



module.exports.payment_callback = async function(req,res){

    try{

if(!req.body || !req.body.Body || ! req.body.Body.stkCallback){

    return res.status(200).json({
        ResultCode:0,
        ResultDesc:'invalid callback received'
    })
}



        let callbackData = req.body.Body.stkCallback;

        let checkoutRequestID = callbackData.CheckoutRequestID;

        let resultCode = callbackData.ResultCode;

        let resultDescription = callbackData.ResultDesc;

        let metadata = callbackData.CallbackMetadata && callbackData.CallbackMetadata.Item;

        let receiptItem = metadata && metadata.find(function(item){
            return item.Name === 'MpesaReceiptNumber';
        })

        let amountItem = metadata && metadata.find(function(item){
            return item.Name === 'Amount';
        })

        let phoneItem = metadata && metadata.find(function(item){
            return item.Name === 'PhoneNumber';
        })


        let payment = await paymentModel.findOne({
            checkoutRequestID:checkoutRequestID
        });


        if(!payment){

            console.log('M-Pesa payment record not found:',checkoutRequestID);

            return res.status(200).json({
                ResultCode:0,
                ResultDesc:'Callback received'
            });

        }


        if(payment.status !== 'pending'){

            return res.status(200).json({
                ResultCode:0,
                ResultDesc:'Payment already processed'
            });

        }


        if(resultCode !== 0){

            payment.status = 'failed';

            payment.resultDescription = resultDescription;

            await payment.save();

            return res.status(200).json({
                ResultCode:0,
                ResultDesc:'Payment failure recorded'
            });

        }

        if(!receiptItem || !amountItem || !phoneItem){
             payment.status = 'failed';

             payment.resultDescription = 'Incomplete payment details received';

             await payment.save();

             return res.status(200).json({
              resultCode:0,
              ResultDesc:'Incomplete payment details'
             })

        }

        let receiptNumber = receiptItem.Value;

        console.log('ORIGINAL STK RECEIPT:', receiptNumber);

        let paidAmount = Number(amountItem.Value);

        let paidPhone = String(phoneItem.Value);

        if(paidAmount !== payment.amount || paidPhone !== payment.phoneNumber){

            payment.status = 'failed';
            payment.resultDescription = 'payment details do not match';

            await payment.save();
            
             return res.status(200).json({
                ResultCode:0,
                ResultDesc:'Payment verification failed'
            });
            

        }

        let contribution = await contributionModel.findById(
            payment.contribution
        )

if(!contribution){
payment.status = 'failed';

payment.resultDescription = 'contribution record not found';

await payment.save();

  return res.status(200).json({
                ResultCode:0,
                ResultDesc:'contribution not found'
            });

}

if(payment.amount > contribution.balance){
    payment.status = 'failed';
    payment.resultDescription = 'payment exceeds outstanding balance';

    await payment.save();

      return res.status(200).json({
                ResultCode:0,
                ResultDesc:'payment exceeds contibution balance'
            });

}

let claimedPayment = await paymentModel.findOneAndUpdate(
    {
        _id:payment._id,
        status:'pending'
    },
    {
        $set:{
            status:'processing'
        }
    },
    {
        returnDocument:'after'
    }
);

if(!claimedPayment){
       return res.status(200).json({
                ResultCode:0,
                ResultDesc:'payment already being processed'
            });
}

let updatedContribution = await contributionModel.findOneAndUpdate(

{
    _id:contribution._id,
    balance:{
        $gte:payment.amount
    }
},
{
    $inc:{
        amountPaid:payment.amount,
        balance:-payment.amount
    }
},
{
   returnDocument:'after'
}

)

if(!updatedContribution){
    payment.status = 'failed';
    payment.resultDescription = 'contribution balance could not be updated'

    await payment.save();

     return res.status(200).json({
                ResultCode:0,
                ResultDesc:'Contribution updated failed'
            });
    
}

updatedContribution.status=updatedContribution.balance === 0
?'paid'
:'partial';

await updatedContribution.save();

payment.status = 'success';

payment.mpesaReceiptNumber = receiptNumber;

payment.resultDescription = resultDescription;

await payment.save();



  return res.status(200).json({
                ResultCode:0,
                ResultDesc:'payment processed susccessfully'
            });





}
    catch(err){

        console.log('M-Pesa callback error:',err);

        return res.status(500).json({
            ResultCode:1,
            ResultDesc:'Callback processing failed'
        });

    }

}


module.exports.reversal_callback = async function(req,res){


















}

module.exports.transaction_status_result = async function(req,res){

try{

    let result = req.body.Result;

    if(!result){
         return res.status(200).json({
        ResultCode:0,
        ResultDesc:'invalid status callback'
    })
    }

    console.log('RESULTS',result)

  return res.status(200).json({
        ResultCode:0,
        ResultDesc:'status result received'
    })


    }
catch(err){

    console.log('error',err)

      return res.status(200).json({
        ResultCode:0,
        ResultDesc:'callback received'
    })




}


}

module.exports.transaction_status_timeout = async function(req,res){

try{

    console.log('transaction status timeout',req.body);

      return res.status(200).json({
        ResultCode:0,
        ResultDesc:'timeout notification recevied'
    })

    }
catch(err){

    console.log('transaction status timeout error',err);

      return res.status(200).json({
        ResultCode:0,
        ResultDesc:'timeout callback recevied'
    })






}

}






















