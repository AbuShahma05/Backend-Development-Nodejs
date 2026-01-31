const express = require("express")
const app = express()
const path = require("path")

const port = 8080;

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/views"))

app.get("/", (req, res) => {
    res.render("home.ejs")
})

app.get("/hello", (req, res) => {
    res.send("Hello")
} )

app.get("/rolldice", (req, res) => {
    let diceval =  Math.floor(Math.random() *6)+1 
    res.render("rolldice.ejs", {num : diceval})
})

app.get("/ig/:username", (req, res) => {
    let {username} = req.params;
    const instadata = require("./data.json")    
    const data = instadata[username]
    console.log(data);
    res.render("instagram.ejs", {data})
    
})

app.listen(port, () =>{
    console.log(`listing to server ${port}`);
})