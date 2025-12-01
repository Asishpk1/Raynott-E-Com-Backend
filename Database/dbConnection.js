const mongoose = require('mongoose')

const ConnectionString = process.env.CONNECTION_STRING

mongoose.connect(ConnectionString).then(res=>{
    console.log('Ecom Server connected to mongoDB Atlas');
    
}).catch(err=>{
    console.log('Connection Failed');
    console.log(err);
    
    
})