require('dotenv').config();
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('node:path');
const passport = require('passport');
require('./configs/passport');

const router = require('./routes/userRouter');
const indexRouter = require('./routes/indexRouter');
const messageRoute = require('./routes/messageRoute');


const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));
app.use(flash());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {maxAge: 24 * 60 * 60 * 1000}
}));

app.use((req , res, next) => {
    res.locals.success_msg = req.flash('success');
    res.locals.error_msg = req.flash('error');
    next();
});

app.use(passport.initialize());
app.use(passport.session());

app.use('/', indexRouter);
app.use('/users', router);
app.use('/messages', messageRoute);


app.listen(3000, function(error){
    if(error){
        console.log(error);
    }
    console.log('Server is running at port 3000');
})