import express from 'express';
import { adminAuth } from './middlewares/adminauth.js';

const app = express();

app.use('/users', adminAuth, (req, res, next) => {
    res.send('user loaded!');
})

app.use('/users/:id', (req, res) => {
    console.log("Request Query = ", req.query);
    console.log("Request Params = ", req.params);
    adminAuth();
    res.send({name: 'sanket', age: 34});
})

app.use("/hello", (req, res) => {
    res.send('Hello, UK!');
})

app.listen(3000);


