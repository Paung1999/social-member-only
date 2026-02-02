const {Router} = require('express');
const pool = require('../configs/database');
const indexRouder = Router();

indexRouder.get('/', async (req,res) => {
    try{
        const user = req.user;
    const messages = await pool.query(`SELECT messages.* , users.username AS author_username 
                                        FROM messages 
                                        LEFT JOIN users ON messages.author_id = users.id 
                                        ORDER BY messages.created_at DESC`);
    res.render('index',{user, messages: messages.rows})

    }catch(err){
        console.log(err);
        res.status(500).send('Error fetching messages');
    }
});

module.exports = indexRouder;