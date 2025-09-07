const express = require("express");
const db = require("./db/connection.js");
const Fruit = require("./models/fruit.js");
const methodOverride = require("method-override"); // new
const morgan = require("morgan"); //new

const path = require("path");
const app = express();


app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method")); // new
app.use(morgan("dev")); // new
// Serve static files
app.use(express.static(path.join(__dirname)));

app.get("/", (req, res) => {
  res.render("index.ejs");
});


app.get("/fruits", async (req, res) => {
  const fruitsData = await Fruit.find();
  res.render("fruits/index.ejs", { fruits: fruitsData });
});

app.get("/fruits/new", (req, res) => {
  res.render("fruits/new.ejs");
});

app.get("/fruits/:id", async (req, res) => {
  const fruitData = await Fruit.findById(req.params.id);
  res.render("fruits/show.ejs", { fruit: fruitData });
});

// POST /fruits
app.post("/fruits", async (req, res) => {
  if (req.body.isReadyToEat === "on") {
    req.body.isReadyToEat = true;
  } else {
    req.body.isReadyToEat = false;
  }
  await Fruit.create(req.body);
  res.redirect("/fruits"); // redirect to index fruits
  console.log("Second: ", req.body);
});

//Delete-------------------------------------
app.delete("/fruits/:fruitId", async (req, res) => {
  await Fruit.findByIdAndDelete(req.params.fruitId);
  res.redirect("/fruits");
});

//Update
app.get("/fruits/:fruitId/edit", async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId);
  res.render("fruits/edit.ejs", {
    fruit: foundFruit,
  });
});

// PUT /fruits/:fruitId
app.put("/fruits/:fruitId", async (req, res) => {
  if (req.body.isReadyToEat === "on") {
    req.body.isReadyToEat = true;
  } else {
    req.body.isReadyToEat = false;
  }
  await Fruit.findByIdAndUpdate(req.params.fruitId, req.body);
  res.redirect("/fruits/" + req.params.fruitId);
});






db.on("connected", () => {
  console.clear();
  console.log(`Connected to MongoDB.`);

  app.listen(3000, () => {
    console.log("Listening on port 3000");
  });
});
