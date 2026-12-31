const fs = require('fs');

const crypto = require('crypto');

const certificate = fs.readFileSync('./certifictaes/SandboxCertificate.cer');

let publicKey = new crypto.X509Certificate(certificate).publicKey;

let password = '';

let encrypted = crypto.publicEncrypt(
    {
        key:publicKey,
        padding:crypto.constants.RSA_PKCS1_PADDING
    },
    Buffer.from(password)
);

console.log(encrypted.toString('base64'));































































