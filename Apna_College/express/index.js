const express = require("express")
const app = express()

let port = 3000;

app.get('/', (req, res) => {
      res.send("This is home page")  
}
),

app.get("/about", (req, res) => {
    res.send("This is about section!")
}),

// app.get("*", (req, res) => {
//     res.send("This path is not exist!")
// })

app.listen(port, () => {
    console.log(`App is listening to port ${port}`);
    
})

app.get("/search", (req, res) => {
    let {q} = req.query
    res.send(`search result for query :  ${q}`)
})