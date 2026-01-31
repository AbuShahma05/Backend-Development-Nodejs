const express = require("express");
const app = express();
const port = 3000;
const path = require("path")

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended : true}))
app.use(express.static(path.join(__dirname, "public")))

app.get("/", (req, res) => {
    res.send("Hello")
})

app.get("/profile/:username", (req, res) => {
    res.send(`welcom to this route, ${ req.params.username}`)
})

app.get("/profile/:username/:age", (req, res) => {
    res.send(`welcom to this route, ${ req.params.username} of age ${ req.params.age}`)
})

app.listen(port, () => {
    console.log(`port is listen to ${port}`);
})