import express from 'express';
import { Connection } from '../models/connection.js';
import { userAuth } from '../middlewares/adminauth.js';
import { User } from '../models/user.js';


const route = express.Router();

route.post("/connection/:status/:toId", userAuth, async(req, res) => {
    const {_id} = req.loggedInUser;
    try {
        const allowedStatus = ['interested', 'ignored'];

        
        const fromId = _id;
        const toId = req.params.toId;
        const status = req.params.status;

        if (!allowedStatus.includes(status)) {
            throw new Error('Invalid request');
        }

        const isToUserExist = await User.findOne({_id: toId});

        if (!isToUserExist) {
            throw new Error('User does not exist');
        }

        const isExist = await Connection.findOne({
            $or: [
                {fromId, toId},
                {fromId: toId, toId: fromId}
            ]
        });

        console.log(isExist);

        if (isExist) {
            throw new Error('Connection already sent!');
        }

        const connection = new Connection({
            fromId, toId, status
        });

        const data = await connection.save();

        res.json({message: 'Connection sent', data})
    }catch(error) {
        res.status(400).send(error.message)
    }
});

export default route;