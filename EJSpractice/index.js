const express = require("express")
const app = express()
let port = 3000
let path = require("path")
app.listen(port, ()=>{
    console.log("server runing at port",port)
})
app.set("view engine" , "ejs")
app.set("views", path.join(__dirname,"/views"))
app.get("/",(req,res)=>{
    res.render("home.ejs")
})
app.get("/interpol",(req,res)=>{
    let diceval=Math.floor(Math.random()*6)+1
    res.render("interpol.ejs",{diceval})
})