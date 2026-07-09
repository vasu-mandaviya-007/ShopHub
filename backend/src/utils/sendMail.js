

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










import nodemailer from "nodemailer";


const sendMail = async (email, subject, content) => {

     const transport = nodemailer.createTransport({
          host: 'smtp.gmail.com',
          port: 465,
          secure: true,
          auth: {
               user: process.env.EMAIL_USER,
               pass: process.env.EMAIL_PASS
          },
     });

     try {

          await new Promise((resolve, reject) => {
               transport.sendMail({
                    from: process.env.EMAIL_USER,
                    to: email,
                    subject: subject,
                    html: content,
               }, (err,info)=>{
                    if(err){
                         console.error(err);
                         reject(err);
                    }else{
                         resolve(info);
                    }
               })
          })

          // await transport.sendMail({
          //      from: process.env.EMAIL_USER,
          //      to: email,
          //      subject: subject,
          //      html: content,
          // });

     } catch (err) {
          console.error(`Email sending failed for ${email}:`, err.message, err.code, err.command);
          throw new Error('Could not send email');
     }
};

export default sendMail;

