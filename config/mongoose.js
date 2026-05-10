//import all required packages 
const mongoose = require('mongoose');

const mongoUrl = (process.env.MONGO_URL || "").trim();

//connect to app to mongodb
mongoose.connect(mongoUrl)
.then(()=>console.log('DB Connected Sucessfully'))
.catch((err)=>console.log(`Connetion Error in Mongodb ${err}`));
