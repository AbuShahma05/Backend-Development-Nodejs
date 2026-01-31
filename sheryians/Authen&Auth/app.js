const express = require("express");
const app = express();
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
const cookieparser = require("cookie-parser")
app.use(cookieparser())



// app.get("/", (req, res) => {
//     // res.cookie("name", "abu shahma")
//     res.send("done")
// })

// app.get("/read", (req, res) => {
//     // console.log(req.cookies);
//     res.send("read page")
// })

// iske pahle sab cookie ka code tha

// now ye bcrypt ka code hai theek hai

// app.get('/', (req, res) => {
//     bcrypt.compare("abu shahm", "$2a$10$gX/58IJKCClpCjCnc7AFOOi3Unc8jBP9qtkLuOZh9CixZFDdg/50a", function(err, res) {
//         // res === true
//         console.log(res);
        
//     });
// })

// upar bcrypt ka code tha

// ye niche jwt ka code hai theek hai na


app.get("/", (req, res) => {
    let token = jwt.sign({email : "abushahma880@gmail.com"}, "secret")
    // res.send("Working")
    res.cookie("token", token)
    res.send("Done")
    // console.log(token);
})

app.get("/read", (req, res) => {
    let data = jwt.verify(req.cookies.token, "secret")
    console.log(data);
})

const port = 3000;

app.listen(port, () => {
    console.log(`server is listining to port ${port}`);
    
})