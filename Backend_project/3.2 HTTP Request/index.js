import express from "express"
const app = express();
const port = 3000

app.get("/", (req, res) => {
    res.send("<h1>Home Page</h1>");
});

app.get("/contact", (req, res) => {
    res.send("<h1>Contact</h1> <h2>+234 913 759 5950</h2>");
});

app.get("/About", (req,res) => {
    res.send("<h1>About Me</h1> <h2>I'm Andi Bitrus Bako an IT Security Engineer</h2>   <p>Ringz Technology Services is a dynamic enterprise founded and solely managed by Andi Bitrus Bako. With a deep-rooted passion for technological innovation and a wealth of expertise in information technology and communication solutions, Ringz Technology Services offers a diverse array of professional services in the technology sector.</p>")
});
app.listen(port, () => {
    console.log(`Server started on port ${port}.`)
});