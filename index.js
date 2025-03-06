import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

// Data Center
let posts = [];

// Post Constructor
function Post(title, content) {
    this.title = title;
    this.content = content;
    this.rawDate = new Date();
    this.date = this.rawDate.toLocaleString();
}

// Add Post
function addPost(title, content) {
    let post = new Post(title, content);
    posts.push(post);
}

// Delete Post
function deletePost(index) {
    posts.splice(index, 1);
}
// Edit Post
function editPost(index, title, content) {
    posts[index] = new Post(title, content);
}

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("home.ejs", { posts: posts });
})

app.get("/view/:id", (req, res) => {
    let index = req.params.id;
    let post = posts[index];
    res.render("view.ejs", { postId: index, title: post.title, content: post.content });
});

app.get("/aboutus", (req, res) => {
    res.render("aboutus.ejs");
});



// Delete Post
app.post("/delete", (req, res) => {
    let index = req.body["postId"];
    deletePost(index);
    res.redirect("/");
});

// Edit Post Page
app.get("/edit/:id", (req, res) => {
    let index = req.params.id;
    let post = posts[index];
    res.render("createpost.ejs", { postId: index, title: post.title, content: post.content });
});

// Update
app.post("/update", (req, res) => {
    let title = req.body["title"];
    let content = req.body["content"];
    let index = req.body["index"];
    editPost(index, title, content);
    res.redirect("/");
});

// Create Post Page
app.get("/createpost", (req, res) => {
    res.render("createpost.ejs");
});

// Save Post
app.post("/save", (req, res) => {
    let title = req.body["title"];
    let content = req.body["content"];

    addPost(title, content);
    res.redirect("/");
});






app.listen(port, () => {
    // addPost("Fun Activities to Bond With Your Cat",  "Teach them tricks using treats and positive reinforcement.\nCreate DIY toys using cardboard boxes or string.\nThe joy of laser pointers and interactive play sessions.")
    addPost("Why Cats Are Truly Special", "Cats bring joy, comfort, and a touch of mystery to our lives. Whether they're lounging in a sunbeam or chasing after a toy mouse, they make every day brighter. Celebrate your cat by giving them love, care, and a little extra chin scratch.")
    console.log(`Listening on port ${port}`)
});