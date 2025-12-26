const express = require("express");
const ejs = require("ejs");
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const bodyParser = require('body-parser');

dotenv.config("", {})

const app = express()
const port = 3000

// middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false}));
app.use(bodyParser.json());
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.use(cookieParser(process.env.SECRET,
    {
        httpOnly: true,
        maxAge: 3600,
    }
))

app.get('/', (req, res) => {
  res.render("index");
});

app.get('/forum', (req, res) => {
  res.render("forum");
});

app.get('/profile', (req, res) => {
  if (req.signedCookies['loggedin'] != "true") {
    return res.redirect('/login');
  }

  res.render("profile", { username: req.signedCookies['username'] , isAdmin: req.signedCookies['admin']});
});

app.get('/login', (req, res) => {
  if (req.signedCookies['loggedin'] == "true") {
    return res.redirect('/profile');
  }

  res.render('login')
});

app.post('/login', (req, res) => {
    if (req.signedCookies['loggedin'] == "true") {
      return res.redirect('/profile');
    }

    const username = req.body['username'];
    const password = req.body['password'];

    if (username && password) {
        res.cookie('loggedin', "true", { signed: true });
        res.cookie('username', username, { signed: true });
    }

    res.redirect('/profile');
})

app.post('/flag', (req, res) => {
  if (req.signedCookies['admin'] != "true") {
    return res.status(403).send("Access denied");
  }
  res.send({ flag: process.env.FLAG || 'fake_flag' });
});

app.get('/logout', (req, res) => {
  res.clearCookie('loggedin');
  res.clearCookie('username');
  res.clearCookie('admin');
  res.redirect('/');
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})
