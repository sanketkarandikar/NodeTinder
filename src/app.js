import express from 'express';
import { connectDB } from './config/database.js';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.js';
import profileRouter from './routes/profile.js';
import connectionRouter from './routes/connection.js';
import { userAuth } from './middlewares/adminauth.js';

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/', authRouter);
app.use('/', userAuth, profileRouter);
app.use('/', userAuth, connectionRouter);





connectDB().then(() => {
    console.log('DB Connected!');
    app.listen(3000, () => {
        console.log('Server Started!');
    });
}).catch((err) => console.log(err));


