import mailer from 'nodemailer';
import dotenv from "dotenv"
dotenv.config()
async function sendEmail( to, subject, text ) {
    try {
        let transporter = mailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            requireTLS: true,
            auth: {
                user: "abdullahjawed2021@gmail.com",
                pass: process.env.Appass,
            },
        });

        let info = await transporter.sendMail({
            from: "abdullahjawed2021@gmail.com",
            to:to,
            subject,
            text,
        });         
        console.log("Email sent: " + info.response);
    } catch (error) {
        console.log("Error sending email: ", error);
        throw error;
    }
}

export default sendEmail;