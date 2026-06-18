require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");

const Blog = require("./models/Blog.js");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", async (req, res) => {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.render("index", { blogs });
});

app.get("/blogs/new", (req, res) => {
    res.render("new");
});

app.post("/blogs", async (req, res) => {
    await Blog.create(req.body);
    res.redirect("/");
});

app.get("/blogs/:id", async (req, res) => {
    const blog = await Blog.findById(req.params.id);
    res.render("show", { blog });
});

app.get("/blogs/:id/edit", async (req, res) => {
    const blog = await Blog.findById(req.params.id);
    res.render("edit", { blog });
});

app.put("/blogs/:id", async (req, res) => {
    await Blog.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/");
});

app.delete("/blogs/:id", async (req, res) => {
    await Blog.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});