import nodemailer from 'nodemailer';

const emailAddr = process.env.SENDER_EMAIL;
const emailPassword = process.env.SENDER_PASSWORD;

let transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: emailAddr,
        pass: emailPassword
    }
});

//takes a recipient email address and an arry of JSON objects that hold a bird common name and descriptive location
module.exports = function sendEmail(emailRecipient, targetsWithLocations) {
    const date = new Date();
    const body = getBody(targetsWithLocations, date);

    let mailOptions = {
        from: emailAddr,
        to: emailRecipient,
        subject: "Bird Alert for " + date.toLocaleDateString(),
        text: body
    };

    transporter.sendMail(mailOptions);
}

function getBody(targetsWithLocations, date) {
    var body = "";

    body += "Alert for birds seen in last 24 hours\n";
    body += "as of " + date.toLocaleString() + "\n";

    targetsWithLocations.forEach((sighting) => {
        body += sighting.bird + " observed at " + sighting.location + "\n";
    });

    return body;
}