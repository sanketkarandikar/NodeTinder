import express from 'express';
import { User } from '../models/user.js';
import { validateProfileData } from '../utils/validations.js';

const route = express.Router();

route.post('/users', async(req, res) => {
    try {
        const Users = await User.find({});
        res.send(Users);
    } catch(err) {
        res.status(400).send('Something went wrong');
    }
});

route.post('/users/view', (req, res) => {
    res.send(req.loggedInUser);
});

route.patch('/users/edit', async(req, res) => {

    const isAllowed = validateProfileData(req);
    if (isAllowed) {

        const loggedIn = req.loggedInUser;
        Object.keys(req.body).forEach((key) => loggedIn[key] = req.body[key]);
        await loggedIn.save();
        res.send('user updated successfully!');
    } else {
        res.status(400).send('invliad request');
    }
})

export default route;