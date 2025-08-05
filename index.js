const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


let users = [];
let items = [];



app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "view", "signup.html"))
});

app.get("/home", (req, res) => {
  res.sendFile(path.join(__dirname, "view", "home.html"));
});

app.post("/signup", (req, res) => {
  const { username, email, password } = req.body;

  const newUser = {}
  newUser.username = username;
  newUser.email = email;
  newUser.password = password;

  if(users.find(user => user.email === newUser.email)){
    return res.redirect("/home");
  }

  users.push(newUser);
  console.log(users)
  res.redirect("/home");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});