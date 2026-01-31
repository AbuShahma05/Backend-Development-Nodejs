const express = require("express");
const app = express()
const mongoose = require("mongoose")
const sampleListing = require("./models/listing.js");
const Listing = require("./models/listing.js");
const path = require("path")

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(() => {
    console.log("Connected to DB");
}).catch(err => {
    console.log(err);
})

async function main() {
    await mongoose.connect(MONGO_URL)
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))

app.get("/", (req, res)=> {
    res.send("Hey! im root")
})

// index route
app.get("/listings", async(req, res) => {
    try{
        const allListings = await Listing.find({});
        console.log(allListings); 
        res.render("listings/index.ejs", {allListings})
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Error fetching listings");
    }
}
)

const port = 3000;

app.listen(port, () => {
    console.log(`server is listing to port ${port}`);
})