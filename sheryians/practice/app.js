const express = require("express");
const app = express();
const cookieparser = require("cookie-parser")
const bcyrpt = require("bcryptjs")

app.use(cookieparser())

const port = 3000;

app.get('/', (req, res) => {
  res.send("working")
})

app.get("/set-cookie", (req, res) => {
    res.cookie("username", "johndoe", {maxAge : 18, httpOnly : true});
    res.send("cookie has been set")
})

bcrypt.genSalt(10, function(err, salt) {
    bcrypt.hash("B4c0/\/", salt, function(err, hash) {
        // Store hash in your password DB.
    });
});

app.listen(port, ()=> {
    console.log(`app is listening to port ${port}`);
})