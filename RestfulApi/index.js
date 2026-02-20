const express = require("express")
const app = express()
const port = 3000
const path = require("path")
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override")
let posts = [
    {
        id: uuidv4(),
        username: "Leon23",
        message: "Today was busy day!"
    },
    {
        id: uuidv4(),
        username: "arya112",
        message: "Good Match!"
    }
]
app.use(methodOverride('_method'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")))
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/views"))
app.listen(port, () => {
    console.log("listening at port", port)
})
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts })
})
app.get("/posts/create", (req, res) => {
    res.render("new.ejs")
})
app.get("/posts/:id/update", (req, res) => {
    const { id } = req.params
    let post = posts.find(post => post.id == id)
    res.render("update.ejs", { post })
})
app.get("/posts/:id", (req, res) => {
    const { id } = req.params
    let post = posts.find(post => post.id == id)
    res.render("post.ejs", { post })
})
app.post("/posts", (req, res) => {
    const { username, message } = req.body
    posts.push({ id: uuidv4(), username, message })
    res.redirect("/posts")
})
app.patch("/posts/:id", (req, res) => {
    const { id } = req.params
    let Newmessage = req.body.message
    let post = posts.find(post => id == post.id)
    // post = {...post , Newmessage} // this will not work because post is a reference to the object in the array, so we need to update the message property of the post object directly
    post.message = Newmessage
    res.redirect("/posts")
})
app.delete("/posts/:id", (req, res) => {
    const {id} =req.params
    posts = posts.filter(post=> id!=post.id)
    res.redirect("/posts")
})
// app.patch("/posts/:id", (req, res) => {
//     try {
//         console.log("Headers:", req.headers["content-type"]);
//         console.log("Body:", req.body);
//         console.log("Params:", req.params);

//         res.send("Check console");
//     } catch (err) {
//         console.error("ERROR:", err);
//         res.status(500).send("Server Error");
//     }
// });

