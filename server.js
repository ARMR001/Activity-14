const express = require("express");
const path = require("path");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.send('<h1>Welcome to Awards Page</h1><a href="/awards">View Awards</a>');
});

app.get("/awards", (req, res) => {
  const awards = [
    { id: 1, title: "Best Picture" },
    { id: 2, title: "Best Actor" },
    { id: 3, title: "Best Actress" },
  ];
  res.render("awards", { awards });
});

app.get("/awards/:id", (req, res) => {
  const id = parseInt(req.params.id);
  let award;

  if (id === 1) {
    award = {
      title: "Best Picture",
      description: "Awarded to the best film of the year.",
      nominees: ["Nominee 1", "Nominee 2", "Nominee 3"],
    };
  } else if (id === 2) {
    award = {
      title: "Best Actor",
      description: "Awarded to the best male performance.",
      nominees: ["Actor 1", "Actor 2", "Actor 3"],
    };
  } else if (id === 3) {
    award = {
      title: "Best Actress",
      description: "Awarded to the best female performance.",
      nominees: ["Actress 1", "Actress 2", "Actress 3"],
    };
  } else {
    return res.status(404).send("Award not found");
  }

  res.render("details", { award });
});

app.listen(8000, () => console.log("Server running at http://localhost:8000"));
