const express = require("express");
const cors = require("cors");
require("dotenv").config();

const mpesa = require("./mpesa");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/mpesa/stkpush", mpesa.stkPush);

app.listen(3000, () => console.log("GNB backend running 🚀"));
