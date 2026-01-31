const express = require('express');
const app = express();

// app.use((req, res, next) => {
//    req.time = new Date(Date.now()).toString();
//    console.log(req.method, req.hostname, req.path, req.time);
//    next()
// })

app.use("/random", (req, res, next) => {
    res.send("i am only believe in jassi bhai because he is the game changer!")
    next();
})

// app.use((req, res, next) => {
//     console.log("Hi, im 2nd middlewares");
//     next()
// })

const checkToken = (req, res, next) => {
    let {token} = req.query;
    if (token === "giveaccess") {
        next()
    }
    res.send("access denied")
}

app.get("/wrong", (req, res) => {
    abcd = abcd;
})

app.get("/api", checkToken, (req, res) => {
    res.send("data")
})

app.get("/", (req, res) => {
    res.send("Hi, im root")
})

app.get("/something", (req, res) => {
    res.send("Hello jii!")
})

app.get("/random", (req, res) => {
    res.send("Hey! im random root")
})

app.use((err, req, res, next) => {
    console.log("------- ERROR--------")
})

app.use((req, res) => {
    res.status(404).send("page not found!")
})

app.listen(3000, () => {
    console.log(`app is listening to port`, 3000);
})