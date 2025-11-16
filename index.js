require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT;

app.get('/' , (req,res) =>{
    res.send("Home page");
})

app.get('/pardhu' , (req,res) =>{
    res.send("Hello hello pardhu pardhu")
})

app.get('/hello' , (req,res) =>{
    res.send('<h1> hello man how are you </h1>')
})

app.listen(port , () =>{
    console.log(`your server is running on the port ${port}`);
})
