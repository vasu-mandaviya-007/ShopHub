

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










// import nodemailer from "nodemailer";


// const sendMail = async (email, subject, content) => {

//      const transport = nodemailer.createTransport({
//           host: 'smtp.gmail.com',
//           port: 587,
//           secure: false,
//           requireTLS : true,
//           logger : true,
//           debug : true,
//           auth: {
//                user: process.env.EMAIL_USER,
//                pass: process.env.EMAIL_PASS
//           },
//      });

//      try {

//           await new Promise((resolve, reject) => {
//                transport.sendMail({
//                     from: process.env.EMAIL_USER,
//                     to: email,
//                     subject: subject,
//                     html: content,
//                }, (err,info)=>{
//                     if(err){
//                          console.error(err);
//                          reject(err);
//                     }else{
//                          resolve(info);
//                     }
//                })
//           })

//           // await transport.sendMail({
//           //      from: process.env.EMAIL_USER,
//           //      to: email,
//           //      subject: subject,
//           //      html: content,
//           // });

//      } catch (err) {
//           console.error(`Email sending failed for ${email}:`, err.message, err.code, err.command);
//           throw new Error('Could not send email');
//      }
// };

// export default sendMail;





import { Resend } from 'resend';

// Process.env se key fetch kar rahe hain
const resend = new Resend(process.env.RESEND_EMAIL_API_KEY);

const sendMail = async (email, subject, content) => {
     try {
          const response = await resend.emails.send({
               // Free tier me strictly yahi 'from' address use karna hai
               from: 'Shopix App <onboarding@resend.dev>',
               to: email, // Abhi ke liye ye wahi email hona chahiye jisse aapne Resend par sign up kiya hai
               subject: subject,
               html: content,
          });

          // Agar Resend API ne koi error diya (jaise unverified email)
          if (response.error) {
               throw new Error(response.error.message);
          }

          console.log(`✅ Email sent successfully to ${email}`);
          return response.data;
     } catch (err) {
          console.error(`❌ Email sending failed for ${email}:`, err.message);
          throw new Error('Could not send email');
     }
};

export default sendMail;