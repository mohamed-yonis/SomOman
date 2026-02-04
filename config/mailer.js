import nodemailer from "nodemailer";

const createTransporter = () => {
  if (!process.env.SMTP_HOST) {
    console.warn("SMTP environment variables are not fully configured");
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  return transporter;
};

export default createTransporter;
