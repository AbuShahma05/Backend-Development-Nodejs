const express = require("express");
const app = express();
const port = 3000;
const cookieparser = require("cookie-parser")
const path = require("path")
const userMOdel = require("./models/user.js")

app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(express.static(path.join(__dirname, "public")))

app.get("/", (req, res) => {
    res.render("index.ejs")
})

app.post("/create", async (req, res) => {
     await userMOdel.create()
})


app.listen(port, () => {
      console.log(`app is listen to ${port}`);    
})