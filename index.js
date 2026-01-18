const express = require('express');
const connectDB = require('./db');
require("dotenv").config()
const users = require('./routes/users')

const app = express();
const port = 3000;

//body parser
app.use(express.json());

//connect to database
connectDB();

app.use('/api',users);




app.get('/',(req,res) =>{
    console.log(" i am inside home page router handler");
    
    res.send("Hello jee welcome to backend  ")
})

app.listen(port, ()=> {
    console.log(`server is running at port ::${port}`);
    
})