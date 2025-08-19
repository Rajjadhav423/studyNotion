const Razorpay = require("razorpay");
require('dotenv').config()

exports.instance = new Razorpay({
	key_id: process.env.RAZORPAY_KEY,
	key_secret: process.env.RAZORPAY_SECRET,
});

// exports.instance = new Razorpay({
// 	key_id:"rzp_test_Gwdo3Paobx9i0u",
// 	key_secret: "0tRw2nBIuPQcvZPWBohYxLTx",
// });
