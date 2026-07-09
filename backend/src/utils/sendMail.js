

import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
     host: 'smtp.gmail.com',
     port: 465,
     secure: true,
     auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
     },
});

const sendMail = async (email, subject, content) => {

     try {

          await transport.sendMail({
               from: process.env.EMAIL_USER,
               to: email,
               subject: subject,
               html: content,
          });

     } catch (err) {
          console.error(`Email sending failed for ${email}:`, err.message, err.code, err.command);
          throw new Error('Could not send email');
     }
};

export default sendMail;

