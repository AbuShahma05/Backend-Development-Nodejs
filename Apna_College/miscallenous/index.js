const express = require("express")
const app = express();

const port = 3000;

app.use(express.urlencoded({extended : true}));
app.use(express.json());

app.get("/register", (req, res) => {
    let {user, pasword} = req.query;
    res.send(`standard get response. welcome ${user}`)
})

app.post("/register", (req, res) => {
    let {user, pasword} = req.body;
    res.send(`standard get response`)
})

app.listen(port, () => {
    console.log(`listining to port ${port}`);
    
})