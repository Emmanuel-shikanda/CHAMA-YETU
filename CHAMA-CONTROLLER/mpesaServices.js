const axios = require('axios');

const baseUrl = process.env.MPESA_ENV === 'production'
  ? 'https://api.safaricom.co.ke'
  :'https://sandbox.safaricom.co.ke';

  let cachedToken = null;

  let tokenExpiry = 0;

  async function getAccessToken(){

    if(cachedToken && Date.now() < tokenExpiry){
        return cachedToken;
    }
    let credentials = Buffer.from(process.env.MPESA_CONSUMER_KEY + ':' + process.env.MPESA_CONSUMER_SECRET).toString('base64');

    let response = await axios.get(
        baseUrl + '/oauth/v1/generate?grant_type=client_credentials',
        {
            headers:{
            Authorization: 'Basic ' + credentials
            }
        }
    );

    cachedToken = response.data.access_token;

    let expiresIn = Number(response.data.expires_in) || 3599;

    tokenExpiry = Date.now() + (expiresIn - 60) * 1000;

    return cachedToken

  }





  function genratePassword(){

    let dateParts = new Intl.DateTimeFormat('en-GB',{
       timeZone:'Africa/Nairobi',
       year:'numeric',
       month:'2-digit',
       day:'2-digit',
       hour:'2-digit',
       minute:'2-digit',
       second:'2-digit',
       hourCycle:'h23'
    }).formatToParts(new Date());

    let dateValues = {};

    dateParts.forEach(function(part){
        if(part.type !== 'literal'){
            dateValues[part.type] = part.value;
        }
    });

    let timestamp =  dateValues.year +
                      dateValues.month +
                       dateValues.day +
                        dateValues.hour+
                         dateValues.minute+
                          dateValues.second;


    let password = Buffer.from(
        process.env.MPESA_SHORTCODE +
        process.env.MPESA_PASSKEY +
        timestamp
    ).toString('base64')

    return {
        password:password,
        timestamp:timestamp
    }


  }

async function  initiateSTKPush(phoneNumber,amount){

    let accessToken = await getAccessToken();

    let credentials = genratePassword();

let payload = {
    BusinessShortCode: process.env.MPESA_SHORTCODE,
    Password: credentials.password,
    Timestamp: credentials.timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: amount,
    PartyA: phoneNumber,
    PartyB: process.env.MPESA_SHORTCODE,
    PhoneNumber: phoneNumber,
    CallBackURL: process.env.MPESA_CALLBACK_URL,
    AccountReference: 'CHAMAYETU',
    TransactionDesc: 'Contribution'
};

 let response = await axios.post(
    baseUrl + '/mpesa/stkpush/v1/processrequest',payload,
    {
        headers:{
            Authorization:'Bearer ' + accessToken,
            'Content-Type':'application/json'
        }
    }
 )
   

return response.data;

}




  module.exports={
    getAccessToken,
    genratePassword,
    initiateSTKPush,
    baseUrl
  }































