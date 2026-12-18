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
   console.log(token, '-----------')
    const secret = jsonwebtoken.verify(token, "Sanket@k")
    if (secret) {
        const users = await User.find({emailId: req.body.emailId});
        req.user = users;
    } else {
        throw new Error('user not found');
    }
     
    next();
}