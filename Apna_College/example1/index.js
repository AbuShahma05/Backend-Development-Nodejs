const express = require("express")
const app = express()

const port = 3000;

app.set("view engine", "ejs")

app.get("/", (req, res) => {
    res.render("home.ejs")
})

app.get("/ig/instagram", (req, res) => {
    res.render("instagram.ejs")
})

app.listen(port, () => {
    console.log(`listening to port ${port}`);
    
})