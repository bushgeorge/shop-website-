const axios = require("axios");

exports.stkPush = async (req, res) => {
  const { phone, amount } = req.body;

  const auth = Buffer.from(
    process.env.CONSUMER_KEY + ":" + process.env.CONSUMER_SECRET
  ).toString("base64");

  const tokenRes = await axios.get(
    "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
    { headers: { Authorization: `Basic ${auth}` } }
  );

  const token = tokenRes.data.access_token;

  const timestamp = new Date().toISOString().replace(/[-:T.Z]/g,"").slice(0,14);
  const password = Buffer.from(
    process.env.SHORTCODE + process.env.PASSKEY + timestamp
  ).toString("base64");

  await axios.post(
    "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
    {
      BusinessShortCode: process.env.SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: amount,
      PartyA: phone,
      PartyB: process.env.SHORTCODE,
      PhoneNumber: phone,
      CallBackURL: "https://yourdomain.com/callback",
      AccountReference: "GNB",
      TransactionDesc: "Shelf Rental"
    },
    { headers: { Authorization: `Bearer ${token}` } }
  );

  res.json({ success: true });
};
