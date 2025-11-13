import express from "express"
import bodyParser from "body-parser"
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("Public"));

//Temporary in-memory storage 
let posts = [];

//Home route to display all blog posts
app.get("/", (req, res) => {
    res.render("index.ejs", { posts: posts });
});

//Compose route to create a new blog post
app.get("/compose", (req, res) => {
    res.render("compose.ejs");
});

//Handle new blog post submission
app.post("/compose", (req, res) => {
    const post = {
        id: Date.now().toString(),
        title: req.body.title,
        content: req.body.content
    };
    posts.push(post);
    res.redirect("/");
});

//Edit page
app.get("/edit/:id", (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    res.render("edit.ejs", { post });   
});

//Handle edit submission 
app.post("/edit/:id", (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    post.title = req.body.title;
    post.content = req.body.content;
    res.redirect("/");
});

//Delete a blog post
app.post("/delete/:id", (req, res) => {
    posts = posts.filter(p => p.id !== req.params.id);
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Server started on port ${port}.`);
});