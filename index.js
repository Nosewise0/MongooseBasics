const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/moviesData");

const newMovies = new mongoose.Schema({
  title: String,
  year: Number,
  rating: Number,
});

const Movies = mongoose.model("Movies", newMovies);
// const legend = new Movies({
//   title: "The Legend of the 7 Golden Vampires",
//   year: 1974,
//   rating: 6.1,
// });

Movies.insertMany([
  { title: "The Legend of the 7 Golden Vampires", year: 1974, rating: 6.1 },
  { title: "The Legend of the 7 Golden Humans", year: 1234, rating: 100 },
  { title: "songkrang", year: 2042, rating: 110 },
]).then((data) => {
  console.log("Data inserted successfully");
  console.log(data)
});
