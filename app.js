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

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})
