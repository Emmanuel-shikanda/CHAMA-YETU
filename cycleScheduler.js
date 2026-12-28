let cron = require('node-cron');

let cyclemodel = require('./model/cycleModel');

let chamaMemberModel = require('./model/chamaMemberModel');

let notificationModel = require('./model/notificationsModule');

let mongoose = require('mongoose');

let chamaModel = require('./model/chamaModel');

///gets todays date in our timeZone
function getTodayDate(){

    let today = new Date();

    let kenyaDate = new Intl.DateTimeFormat('en-GB',{
        timeZone:'Africa/Nairobi',
        year:'numeric',
        month:'2-digit',
        day:'2-digit'
    })


    let parts = kenyaDate.formatToParts(today);

    let year = Number(parts.find(function(part){
     return part.type === 'year';
    }).value);

    let month = Number(parts.find(function(part){
     return part.type === 'month';
    }).value);

    let day = Number(parts.find(function(part){
     return part.type === 'day';
    }).value);


return new Date(Date.UTC(year,month - 1,day));

}

function normalizeDate(date){

    let currentDate = new Date(date);

    return new Date(Date.UTC(
        currentDate.getUTCFullYear(),
        currentDate.getUTCMonth(),
        currentDate.getUTCDate()

    ))


}

async function updateCycleRounds(){

    let today = getTodayDate();

    let activeCycles = await cyclemodel.find({
        status:'active'
    })

    for(let cycle of  activeCycles ){
        let currentRound = 0;
        for(let round of cycle.rounds){
            if(normalizeDate(round.scheduledDate).getTime()<=today.getTime()){
                currentRound = round.roundNumber;
            }
        }

       let lastRound = cycle.rounds[cycle.rounds.length - 1];

        for(let round of cycle.rounds){
            if(round.roundNumber < currentRound){
                round.status = 'completed';
            }else if(round.roundNumber === currentRound){
               round.status = 'current';
            }
            else{
                round.status = 'upcoming';
            }
        }

        if(lastRound && today.getTime() > normalizeDate(lastRound.scheduledDate).getTime()){
            cycle.status = 'completed';
            lastRound.status = 'completed';
           
        }

         cycle.currentRound = cycle.status === 'completed' ? cycle.totalRounds : currentRound;
            await cycle.save();

        if(cycle.status === 'completed'){
let participattingMembersId = [];

for(let round of cycle.rounds){
    let memberId = String(round.member);
    if(!participattingMembersId.includes(memberId)){
        participattingMembersId.push(memberId);
    }
}

let chama = await chamaModel.findById(cycle.chama);

let participatingMembers = await chamaMemberModel.find({
    _id:{$in:participattingMembersId}
})

let batchId = new mongoose.Types.ObjectId();

await notificationModel.insertMany(
participatingMembers.map(function(member){
   
        return{
            chama:cycle.chama,
            recipient:member.user,
            audience:'member',
            title:'Cycle completed',
            message:'The cycle " '+ cycle.name +' " has been completed. Thank you for participating.',
            category:'system',
            batchId:batchId
        };


    })
);

await notificationModel.create({
           chama:cycle.chama,
            recipient:chama.chairman,
            audience:'chairman',
            title:'Cycle completed',
            message:'The cycle " '+ cycle.name +' " has been completed. Thank you for participating.',
            category:'system',
            batchId:batchId
})



await chamaMemberModel.updateMany(
            {
                chama:cycle.chama,
                status:'suspended',
                suspensionReason:'not-selected'
            },
            {
                $set:{
                    status:'active',
                    suspensionReason:null
                }
            }
        )

        }
    }


}


updateCycleRounds().catch(function(error){
    console.log('cycle sheduler startup error:',error);
})

cron.schedule('5 0 * * *',function(){
    updateCycleRounds().catch(function(error){
console.log('cycle sheduler startup error:',error);
    });

},{
    timezone:'Africa/Nairobi'
})





module.exports = updateCycleRounds


























