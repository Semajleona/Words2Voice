//module.exports = function (app, passport, db) {

// normal routes ===============================================================

// LOGIN PAGE//
app.get('/Public/index.html', function (req, res) {
  res.sendfile('_dirname + /Public/index.html');
});

// SIGNUP PAGE//
app.get('/signup.html', function (req, res) {
  res.sendfile('_dirname + /Public/signup.html');
});

// DASHBAORD PAGE//
app.get('/dashboard.html', function (req, res) {
  res.sendfile('_dirname + /Public/dashboard.html');
});

// BANK PAGE//
app.get('/bank.html', function (req, res) {
  res.sendfile('_dirname + /Public/bank.html');
});


// COMMUNICATE PAGE//
app.get('/communicate.html', function (req, res) {
  res.sendfile('_dirname + /Public/communicate.html');
});


// PRACTICE PAGE//
app.get('/practice.html', function (req, res) {
  res.sendfile('_dirname + /Public/practice.html');
});


// ACCOUNT PAGE//
app.get('/account.html  ', function (req, res) {
  res.sendfile('_dirname + /Public/account.html ');
});



































/*

// PROFILE SECTION =========================
app.get('/profile', isLoggedIn, function (req, res) {
  db.collection('messages').find().toArray((err, result) => {
    if (err) return console.log(err)
    res.render('profile.ejs', {
      user: req.user,
      messages: result
    })
  })
});

// LOGOUT ==============================
app.get('/logout', function (req, res) {
  req.logout(() => {
    console.log('User has logged out!')
  });
  res.redirect('/');
});
*/
