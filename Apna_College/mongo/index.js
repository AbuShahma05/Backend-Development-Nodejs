const mongoose = require('mongoose');

main()
  .then(() => {
    console.log("Connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}


const USerSchema = new mongoose.Schema({
    name : String,
    email : String,
    age : Number
})

const abushahmaScheme = new mongoose.Schema({
  name : String
})

const abu = mongoose.model('abu', abushahmaScheme)

const one = new abu({name : "abu shufyan"})
// console.log(one);

const bookSchema = new mongoose.Schema({
  title : String,
  author : String,
  body : String,
  price: {
    type : String
  }
})


const book = new mongoose.model('book', bookSchema)

const book1 = book({
    title : "the persuit of happiness",
    author : "falana",
    body : "hello evertuone hksdjfhlfhslkfjsdklfh",
    price : 29
})

book1.save();