import express from 'express'
import bcrypt from "bcryptjs";
import MongoClient from 'mongodb';
import 'dotenv/config';
import sendEmail from './sendEmail'

const app = express();
const port = process.env.PORT || 3000;

const client = new MongoClient(process.env.MONGO_URI);
await client.connect();

const database = client.db("db");
//const users = database.collection("users");
//const targets = database.collection("targets");

app.use(express.json());



app.post('/api/send_email', (req, res) => {
    const targetsAndLocations = getTargetsAndLocations();
    const email = process.env.RECIPIENT_EMAIL_TEST; //change this to get email from user session

    sendEmail(email, targetsAndLocations);
    //check if it worked and then send status code response
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});