require('dotenv').config();
const express=require('express');
const app=express();

const port=3000;

app.get('/',(req,res) =>{
    res.send('Hello World!');
})

app.listen(port,()=>{
    console.log(`Eample app listening on port ${port}`);
})

app.get('/login',(req,res)=>{
    res.send('<h1>please login at chai or code</h1>')
})

app.get('/youtube',(req,res)=>
{
    res.send('<h2>chai aur code</hw2')
})

app.listen(process.env.port,()=>{
    console.log(`App is runninng on ${port}`)
})
app.get('/ipl',(req,res)=>{
    res.send('<h>I will master backemd</h>')
})