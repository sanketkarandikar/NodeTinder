import express from 'express';
import { userAuth } from '../middlewares/adminauth.js';
import { User } from '../models/user.js';

const route = express.Router();

route.post('/users', userAuth, async(req, res) => {
    try {
        const Users = await User.find({});
        res.send(Users);
    } catch(err) {
        res.status(400).send('Something went wrong');
    }
});

export default route;