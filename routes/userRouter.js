const {Router } = require('express');
const passport = require('passport');
const bcrypt = require('bcryptjs');
const LocalStrategy = require('passport-local').Strategy;

const pool = require('../configs/database');
const { isAuth, isMember } = require('../middleware/auth');


const userRouter = Router();

userRouter.get('/profile', isAuth, async (req,res)=> {
    const user = req.user;
    res.render('profile', {user});
});
userRouter.get('/signup', (req, res) => res.render('sign-up'));
userRouter.post('/signup', async(req, res, next) => {
    try{
        if(!req.body.first_name || !req.body.last_name || !req.body.username || !req.body.password){
            req.flash('error', 'All fields are required');
            return res.status(400).render('sign-up');
        }
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        await pool.query('INSERT INTO users (first_name, last_name, username, password) VALUES ($1, $2, $3, $4)',[req.body.first_name, req.body.last_name, req.body.username, hashedPassword]);
        
        req.flash('success', 'User registered successfully, please login');
        res.status(201).redirect('/users/login');
    }catch(error){
        console.log(error);
        next(error);
    }
} );

userRouter.get('/login', (req, res) => res.render('login'));
userRouter.post('/login', 
    passport.authenticate('local', {
        successRedirect: '/',
        failureRedirect: '/login',
        failureFlash: true,
    })
);

userRouter.get('/logout', (req,res, next)=> {
    req.logout((err) => {
        if(err){
            return next(err);
        }
        res.redirect('/');
    });
});

userRouter.get('/protected-route',isAuth, isMember('pro'), async (req,res, next)=>{
    res.render('protected-route');
})

userRouter.post('/upgrade',isAuth, async(req,res,next)=> {
    try{
        const { id } = req.user;
        const result = await pool.query('SELECT membership_status FROM users WHERE id = $1', [id]);
        if(result.rows.length === 0 ) {
            req.flash('error', 'User not found');
            return res.status(404).redirect('/');

        }
        const currentMembershipStatus = result.rows[0].membership_status;
        if(currentMembershipStatus === 'pro') {
            req.flash('error', 'User is already a pro member');
            return res.status(400).redirect('/');

        } 
        await pool.query('UPDATE users SET membership_status = $1 WHERE id = $2', ['pro', id]);
        req.flash('success', 'Membership upgraded successfully');
        res.status(200).redirect('/');

    }catch(error){
        console.log(error);
        next(error);
    }
});

module.exports = userRouter;