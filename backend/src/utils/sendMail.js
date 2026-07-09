

// import nodemailer from "nodemailer";


// const sendMail = async (email, subject, content) => {

//      const transport = nodemailer.createTransport({
//           host: 'smtp.gmail.com',
//           port: 465,
//           secure: true,
//           auth: {
//                user: process.env.EMAIL_USER,
//                pass: process.env.EMAIL_PASS
//           },
//      });

//      try {

//           await transport.sendMail({
//                from: process.env.EMAIL_USER,
//                to: email,
//                subject: subject,
//                html: content,
//           });

//      } catch (err) {
//           console.error(`Email sending failed for ${email}:`, err.message, err.code, err.command);
//           throw new Error('Could not send email');
//      }
// };

// export default sendMail;




import axios from "axios";
import dotenv from 'dotenv';
dotenv.config();

const sendMail = async (email, subject, content) => {

     console.log(email);

     try {
          const response = await axios.post(
               "https://api.brevo.com/v3/smtp/email",
               {
                    sender: {
                         name: "ShopHub",
                         email: process.env.EMAIL_USER, // tumhara Brevo-verified Gmail address
                    },
                    to: [{ email: email }],
                    subject: subject,
                    htmlContent: content,
               },
               {
                    headers: {
                         "api-key": process.env.BREVO_API_KEY,
                         "Content-Type": "application/json",
                         Accept: "application/json",
                    },
               }
          );

          console.log(`Email sent to ${email}, messageId:`, response.data.messageId);
          return response.data;

     } catch (err) {
          console.error(
               `Email sending failed for ${email}:`,
               err.response?.data || err.message
          );
          throw new Error("Could not send email");
     }
};

export default sendMail;

