import nodemailer from 'nodemailer';

//takes a recipient email address and an arry of JSON objects that hold
//a bird common name, a location name, and a date
export default async function sendEmail(emailRecipient, observations) {
    const emailAddr = process.env.SENDER_EMAIL;
    const emailPassword = process.env.SENDER_PASSWORD;

    if (!emailRecipient || !emailAddr || !emailPassword) {
        throw new Error("Email configuration is missing");
    }

    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
            user: emailAddr,
            pass: emailPassword
        }
    });

    const date = new Date();
    const body = getBody(observations, date);

    const info = await transporter.sendMail({
        from: emailAddr,
        to: emailRecipient,
        subject: `Bird Alert for ${date.toLocaleDateString()}`,
        text: body
    });

    console.log(`Email sent: ${info.messageId}`);
    return info;
}

function getBody(observations, date) {
    var body = "";

    body += "Alert for birds seen in last 24 hours\n";
    body += "as of " + date.toLocaleString() + "\n";

    observations.forEach((observation) => {
        body += observation.bird + " observed at " + observation.location + "\n" + " on " + observation.date;
    });

    return body;
}