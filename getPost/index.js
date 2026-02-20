const express = require('express')
const app = express()
const port= 8080
//middleware
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.get("/submit",(req,res)=>{
    const{username , password}= req.query
    res.send(`<h1>Welcome to ${username}</h1>`)
})
app.post("/submit",(req,res)=>{
    console.log(req.body)
    const{username , password}= req.body
    res.send(`<h1>Welcome to ${username}</h1>`)
})
app.listen(port,()=>{
    console.log("Server started")
})