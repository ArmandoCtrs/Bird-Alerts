import express from 'express'
import bcrypt from "bcryptjs";
import { MongoClient } from 'mongodb';
import 'dotenv/config';
import sendEmail from './sendEmail.js'
import getObservations from './getObservations.js'
import { readFile } from 'node:fs/promises';
import { stringify } from 'node:querystring';

const app = express();
const port = process.env.PORT || 3000;

const client = new MongoClient(process.env.MONGO_URI);
await client.connect();

const database = client.db("db");
//const users = database.collection("users");
//const targets = database.collection("targets");

app.use(express.json());

app.post('/api/send_email', async (req, res) => {
    try {
        const targets = await loadTargets();
        const locations = await loadLocations();
        const observations = await getObservations(targets, locations);

        await sendEmail(
            process.env.RECIPIENT_EMAIL_TEST,
            observations
        );

        res.sendStatus(200);
    } catch (error) {
        console.error("Failed to send email:", error);
        res.status(500).json({ error: "Failed to send email" });
    }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});


async function loadTargets() {
  var targetList = [""];

  try {
    const data = await readFile('./example_data/bird_list.txt', 'utf8');
    targetList = data.split("\n");
  } catch (err) {
    console.error('Error reading file:', err);
  }

  return targetList;
}

async function loadLocations() {
  var locationList = [""];

  try {
    const data = await readFile('./example_data/location_list.txt', 'utf8');
    locationList = data.split("\n");
  } catch (err) {
    console.error('Error reading file:', err);
  }

  return locationList;
}