
// server.js

require('dotenv').config();
console.log(Boolean(process.env.MONGODB_URI));
let mongoose = require('mongoose');
let Word = require('./models/word.js')
let Category = require('./models/category.js')




let express = require('express');
let app = express();
var port = process.env.PORT || 8080;
//const MongoClient = require('mongodb').MongoClient

var passport = require('passport');
var flash = require('connect-flash');

var morgan = require('morgan');
var cookieParser = require('cookie-parser');
var bodyParser = require('body-parser');
var session = require('express-session');
const { words } = require('lodash');





// configuration ===============================================================








mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('connected to MongoDB'))
  .catch(err => console.log(err));// connect to our database

require('./config/passport.js')(passport); // pass passport for configuration

// set up our express application
app.use(morgan('dev')); // log every request to the console
app.use(cookieParser()); // read cookies (needed for auth)
app.use(bodyParser.json()); // get information from html forms
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('Public'))
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: true,
  saveUninitialized: true
}));

app.use(passport.initialize());
app.use(passport.session());
app.use(flash());

// Routes ===============================================================
app.post('/signup', passport.authenticate('local-signup', {
  successRedirect: '/bank.html',
  failureRedirect: '/signup.html',
  failureFlash: true
}));


app.post('/login', passport.authenticate('local-login', {
  successRedirect: '/bank.html',
  failureRedirect: '/index.html',
  failureFlash: true
}));

app.post('/words', function (req, res) {

  Word.create({
    // this like leons exmaple with student except my ibject holds word,type,category, and phto req is reciving info from the frontend
    word: req.body.word,
    type: req.body.type,
    category: req.body.category,
    photo: req.body.photo
  })
    .then(savedWord => res.json(savedWord))

})

app.post('/categories', function (req, res) {
  Category.create({
    name: req.body.name,
  })
    .then(savedCategory => res.json(savedCategory))
})

app.get('/categories', function (req, res) {
  Category.find() // find all info on mongodb in my words collection
    .then(categories => res.json(categories)) // recieves info from mongodb
    .catch(err => { // sends the docs back to frontend 
      console.log(err)
    })
})


//this will pull all my words from my word bank from Mongodb and show when the bank page is displayed
app.get('/words', function (req, res) {
  Word.find() // find all info on mongodb in my words collection
    .then(words => res.json(words)) // recieves info from mongodb
    .catch(err => { // sends the docs back to frontend 
      console.log(err)
    })
})


//remove items from bank
//the id comes from mongodb it creates a id for each item added to my bank its alsosent to express
// req.params is from express it saves info/values taken from the url
// $set allows you to change the value of a property on mongodb w/o having to create a whole new document
app.delete('/words/:id', (req, res) => {
  Word.findOneAndDelete({ _id: req.params.id })
    .then(data => res.json(data))
    .catch(err => res.status(500).json(err))
})

app.delete('/categories/:id', (req, res) => {
  Category.findOneAndDelete({ _id: req.params.id })
    .then(data => res.json(data))
    .catch(err => res.status(500).json(err))
})


// edit items in bank

app.put('/words/:id', function (req, res) {
  Word.findByIdAndUpdate(req.params.id, {
    word: req.body.word
  })
    .then(data => res.json(data))
    .catch(err => res.status(500).json(err))
})

app.put('/categories/:id', (req, res) => {
  Category.findOneAndUpdate({ _id: req.params.id, }, {
    name: req.body.name
  })
    .then(data => res.json(data))
    .catch(err => res.status(500).json(err))
})
//app.set('view engine', 'ejs'); // set up ejs for templating

// required for passport
/*app.use(session({
  secret: 'rcbootcamp2021b', // session secret
  resave: true,
  saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session()); // persistent login sessions
app.use(flash()); // use connect-flash for flash messages stored in session
*/


// launch ======================================================================
app.listen(port);
console.log('The magic happens on port ' + port);




