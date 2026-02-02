const { Router } = require('express');
const pool = require('../configs/database');
const messageRoute = Router();
const { isMember, isAdmin } = require('../middleware/auth');

messageRoute.get('/create', isMember('pro'), (req,res) => res.render('create-message'));

messageRoute.get('/:id', async (req,res) => {
    try{
        const {id } = req.params;
        const user = req.user;
        const message = await pool.query(`SELECT messages.* , users.username AS author_username 
                                        FROM messages 
                                        LEFT JOIN users ON messages.author_id = users.id
                                        WHERE messages.id = $1`, [id]);
        if(message.rows.length === 0){
            req.flash('error', 'Message not found');
            return res.status(404).redirect('/');
        }                                

        res.render('detail', {user,message: message.rows[0]});

    }catch(error){
        console.log(error);
        res.status(500).send('Error fetching message');
    }
});


messageRoute.post('/create',isMember('pro'), async(req, res)=> {
    try{
        const title = req.body.title;
        const body_text = req.body.body_text;
        const author_id = req.user.id;
        if(!title || !body_text){
            req.flash('error', 'Title and body text are required');
            return res.status(400).redirect('/messages/create');
        
        }
        await pool.query('INSERT INTO messages (title, body_text, author_id) VALUES ($1, $2, $3)', [title, body_text, author_id]);
        req.flash('success', 'Message created successfully');
        res.status(201).redirect('/');

    }catch(error){
        console.log(error);
        res.status(500).send('Error creating message');
    }
});

messageRoute.delete('/:id', isAdmin('admin'), async(req,res)=> {
    try{
        const {id } = req.params;
        await pool.query('DELETE FROM messages WHERE id = $1', [id]);
        res.json({ success: true, message: 'Message deleted successfully' });


    }catch(error){
        console.log(error);
        res.status(500).send('Error deleting message');
    }
});

module.exports = messageRoute;