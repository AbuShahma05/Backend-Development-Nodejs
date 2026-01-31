const express = require("express");
const app = express()
const path = require("path")
const mongoose = require("mongoose");
const chat = require("./models/chat");


app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true })); // For parsing form data


main()
.then(() => {
    console.log("connection successful");
    
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}

const chats = [
    {
        from :"user1",
        to : "user2",
        msg : "Hello!",
        id : 1
    },
    {
        from : "user2",
        to : "user1",
        msg : "Hello everyone!",
        id : 2
    },
    {
        from : "user3",
        to : "user4",
        msg : "Good morning!",
        id : 3
    }
]


app.get("/", (req, res) => {
    res.send("everything is working fine")
})


app.get("/chats", (req, res) => {
   res.render("create.ejs", {chats})
})

app.get("/chats/new", (req, res) => {
    res.render("new.ejs")
})

app.post("/chats", (req, res) =>{
    let {from, to, msg} = req.body;
    chats.push({from, to, msg})
    res.redirect("/chats")
})

    app.get("/chats/:id", (req, res) => {
        const { id } = req.params;
        const chat = chats.find((chat) => chat.id === parseInt(id));
        
        if (!chat) {
            return res.status(404).send("Chat not found");
        }
        
        res.render("show.ejs", { chat });
    });
    
    app.get("/chats/:id/edit", (req, res) => {
        let {id} = req.params;
        const chat = chats.find((chat) => chat.id === parseInt(id));
        res.render("edit.ejs", {chat})
    })

    app.patch("/chats/:id", (req, res) => {
        let {id} = req.params;
        let {to, msg} = req.body;
        const chat = chats.find((chat) => chat.id === parseInt(id));
        if (chat) {
            chat.to = to;
            chat.msg = msg;
        }
        res.redirect("/chats")
    })



const port = 3000;

app.listen(port, () => {
    console.log(`server is listening to port ${port}`);
    
})