const express = require("express")
const app = express()
const port = 3000
app.listen(port , ()=>{
    console.log(`app is listening at ${port}`)
}) 

app.get("/:username/:id",(req , res)=>{
    let {username , id} = req.params
    res.send(`<h1>Hello @${username} welcome to my page</h1>`)
})

app.get("/",(req , res)=>{
    res.send("<h1>Root contacted</h1>")
})

app.get("/search",(req , res)=>{
    let {q} = req.query
    if(!q){
        res.send("Notging searched!")
    }
    console.log(req.query)
    res.send(`<h1>Search contacted at ${q}</h1>`)
})

app.get("/contact",(req , res)=>{
    res.send("<h1>Contact page contacted</h1>")
})
app.post("/", (req , res)=>{
    res.send("<h1>Post request on root</h1>")
})
// app.use((req , res)=>{
//     console.log("request has been revieved")
//     res.send("<h1>Hello from express</h1>")
// })