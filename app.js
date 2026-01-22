const express = require("express");
const path = require("path");
const newsRoutes = require("./routes/news");

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", newsRoutes);

/* 404 */
app.use((req, res) => {
    res.status(404).render("404");
});

app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});
