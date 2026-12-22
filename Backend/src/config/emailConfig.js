// const nodemailer = require("nodemailer");

// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST,
//   port: Number(process.env.SMTP_PORT),
//   secure: process.env.SMTP_PORT === "465",
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS
//   }
// });
// transporter.verify((error, success) => {
//   if (error) {
//     console.log("SMTP CONNECTION FAILED:", error);
//   } else {
//     console.log("SMTP SERVER READY:", success);
//   }
// });

const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const transporter = {
  sendMail: async (mailOptions) => {
    try {
      const result = await resend.emails.send({
        from: "CampusPlace <onboarding@resend.dev>",
        to: Array.isArray(mailOptions.to)
          ? mailOptions.to
          : [mailOptions.to],
        subject: mailOptions.subject,
        html: mailOptions.html,
        text: mailOptions.text,
        replyTo: mailOptions.replyTo,
      });

      if (result.error) {
        throw new Error(result.error.message);
      }

      console.log("Email sent successfully:", result.data.id);

      return {
        messageId: result.data.id,
        accepted: Array.isArray(mailOptions.to)
          ? mailOptions.to
          : [mailOptions.to],
      };
    } catch (error) {
      console.error("Resend email error:", error.message);
      throw error;
    }
  },
};


module.exports = transporter;