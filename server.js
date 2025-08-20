"use strict";
const path = require("path");
const express = require("express");
const workingHours = require("./middleware/workingHours");
const app = express();
const PORT = process.env.PORT || 3000;
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(workingHours);
app.get("/", (req, res) => {
  res.render("home", { pageTitle: "Home" });
});
app.get("/services", (req, res) => {
  res.render("services", { pageTitle: "Our Services" });
});
app.get("/contact", (req, res) => {
  res.render("contact", { pageTitle: "Contact Us" });
});
app.use((req, res) => {
  res.status(404).send("Page not found");
});
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
