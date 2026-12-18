import { User } from "../models/user.js";
import jsonwebtoken from 'jsonwebtoken';



export const adminAuth = (req, res, next) => {
    const token = 123;
    if (token === 123) {
        console.log('Looks OK');
        next();
    } else res.send('Unauthorized access');
}

export const userAuth = async(req, res, next) => {
   const {token} = req.cookies;
    const {_id} = jsonwebtoken.verify(token, "Sanket@k")
    if (_id) {
        const users = await User.findOne({_id });
        req.loggedInUser = users;
        console.log(req.loggedInUser);
        next();
    } else {
        throw new Error('user not found');
    }
}