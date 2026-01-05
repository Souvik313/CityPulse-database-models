import express from 'express';
import dotenv from 'dotenv';
import { PORT } from './config/env.js';
import connectToDatabase from './database/mongodb.js';
import cors from 'cors';
import bodyParser from 'body-parser';

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get('/' , (req, res) => {
    res.send("Welcome to the social media api");
})

app.listen(PORT, async () =>{
    console.log(`Listening to server on http://localhost:${PORT}`);

    await connectToDatabase();
});

export default app;