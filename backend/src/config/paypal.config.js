import dotenv from 'dotenv';

dotenv.config();

console.log('\n');
console.log('PAYPAL_CLIENT_ID:', process.env.PAYPAL_CLIENT_ID);
console.log('PAYPAL_CLIENT_SECRET:', process.env.PAYPAL_CLIENT_SECRET);
console.log('PAYPAL_BASEURL:', process.env.PAYPAL_BASEURL);
console.log('\n');

export const paypalConfig = {
    clientId: process.env.PAYPAL_CLIENT_ID,
    clientSecret: process.env.PAYPAL_CLIENT_SECRET,
    baseUrl: process.env.PAYPAL_BASEURL
}