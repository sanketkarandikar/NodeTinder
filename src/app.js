import express from 'express';

const app = express();

app.use("/hello", (req, res) => {
    res.send('Hello, UK!');
})

app.listen(3000);


