const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
const pool = require('./database');

passport.use(
    new LocalStrategy(async (username, password, done) => {
        try{

            const {rows } = await pool.query('SELECT * FROM users WHERE username = $1 ', [username]);
            const user = rows[0];

            if(!user){
                return done(null, false, {message: 'User not found!'});
            }

            const matched = await bcrypt.compare(password, user.password);
            if(!matched){
                return done(null,false, {message: 'Incorrect password'});
            } 
            return done(null, user);
        }catch(error){
            console.log(error);
        }
        
    })
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    const user = rows[0];
    // If user is not found, pass null for the user object
    done(null, user || null);
  } catch(err) {
    done(err, null);
  }
});
