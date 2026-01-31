const express = require("express");
const app = express();
const path = require("path")
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override")

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({extended: true}))

app.use(methodOverride('_method'))

const port = 3000;

app.get("/", (req, res) => {
    res.send(`server working well`)
})

let posts = [
    {
        id : uuidv4(),
        username : "@abu shahma",
        content : "hey im selected for my 1st internship"
    },
    {
        id : uuidv4(),
        username : "@chai or code",
        content : "Hanji kaise ho aap sabhi"
    },
    {
        id : uuidv4(),
        username : "@apna college",
        content : "hii everyone, or aaj hamlog seekhne wale hai...."
    },
    {
        id : uuidv4(),
        username : "@ranveer",
        content : "podcast with karan aujla"
    }
]

app.get("/posts", (req, res) => {
    res.render("index.ejs", {posts})
})

app.get("/posts/new", (req, res) => {
    res.render("new.ejs")
})

app.post("/posts", (req, res) => {
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id,username, content})
    // res.send("post request working!")
    // res.send ko hata kar res.redirect use kar rhe hai!
    // taaki page redirect na ho!
    res.redirect("/posts")
})

app.get("/posts/:id", (req, res) => {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", {post})
})

app.get("/posts/:id/edit", (req, res) => {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", {post})
})

app.patch("/posts/:id", (req, res) => {
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts")
})

app.delete("/posts/:id", (req, res) => {
    let {id} = req.params;
    posts = posts.filter((p) => id === p.id);
    res.redirect("/posts")
})

app.listen(port, () => {
    console.log(`server is listen to ${port}`);
})