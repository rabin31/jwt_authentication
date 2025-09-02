const mongoose = require("mongoose");
const mongourl = process.env.MONGO_URI;

mongoose.connect(mongourl, {
  ssl: true,
  tlsAllowInvalidCertificates: false,
}).then(()=>{
  console.log("Database connected sucessfully");
  
}).catch=(err)=>{
  console.log("Databse connection failed");
  
}

module.exports = mongoose