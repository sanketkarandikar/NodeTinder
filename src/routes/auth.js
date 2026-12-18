import express from 'express';
import bcrypt from 'bcrypt';
import { validateSignupData } from '../utils/validations.js';
import { User } from '../models/user.js';

const route = express.Router();

route.post("/signup", async(req, res) => {
    try{
    validateSignupData(req);
    const { password, emailId, firstName, lastName, gender, age } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({
        firstName,
        lastName,
        emailId,
        age,
        password: passwordHash,
        gender
    });
    const apiRes = await user.save();
    res.send(apiRes);
    }
    catch(err) {
        console.log(err);
        res.send(err.message)
        .status(500);
    }
})

route.post('/login', async(req, res) => {
    const {emailId, password} = req.body;
    try{
    const user = await User.findOne({emailId});
    if (!user) {
        throw new Error('User not found');
    } 

    const isPassowrdMatch = await bcrypt.compare(password, user?.password);
    
    if(isPassowrdMatch) {

        const jwt = await user.getJWT();
        res.cookie('token', jwt);
        res.send('Login successful!');
    } else {
        throw new Error ('Please enter correct username and password');
    }
    }catch(err) {
        res.status(400).send(err.message);
    }
})

route.post('/logout', async (req, res) => {
    res.cookie('token', null).send();
})

export default route;