const express = require('express')
const cors = require('cors')
const router = require('./Router/Router')
require('dotenv').config()
require('./Database/dbConnection')

const EcomServer = express()

EcomServer.use(cors())

EcomServer.use(express.json())

EcomServer.use(router)

const PORT = process.env.PORT || 3000

EcomServer.listen(PORT,()=>{
    console.log(`Ecom server running at PORT ${PORT}`);
    
})

EcomServer.get('/',(req,res)=>{
    res.status(200).send('<h1>Server running and waiting for Client request</h1>')
})