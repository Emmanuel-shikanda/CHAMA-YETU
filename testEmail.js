require('dotenv').config();

const { sendingWelcomeEmail } = require('./utils/emails');

async function testEmail() {

    const result = await sending(
        'shikandemmanuel@gmail.com',
        'Emmanuel'
    );

    console.log('Email result:', result);

}

testEmail();


















