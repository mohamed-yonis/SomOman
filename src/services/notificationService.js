import createTransporter from "../../config/mailer.js";

const transporter = createTransporter();

const ADMIN_NOTIFICATION_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL;

const sendAdminNewRequestEmail = async (request) => {
  if (!ADMIN_NOTIFICATION_EMAIL) {
    console.warn(
      "ADMIN_NOTIFICATION_EMAIL is not configured; skipping admin email"
    );
    return;
  }

  const mailOptions = {
    from: process.env.SMTP_FROM || ADMIN_NOTIFICATION_EMAIL,
    to: ADMIN_NOTIFICATION_EMAIL,
    subject: `New SomOman Service Request from ${request.fullName}`,
    text: `
New service request received:

Name: ${request.fullName}
Phone: ${request.phone}
Location: ${request.location}
Service Type: ${request.serviceType}
Service Category: ${request.serviceCategory}
Preferred Date: ${request.preferredDate.toDateString()}
Preferred Time: ${request.preferredTime}
Payment Method: ${request.paymentMethod}
Payment Status: ${request.paymentStatus}
Status: ${request.status}

Description:
${request.description || "N/A"}
    `.trim(),
  };

  await transporter.sendMail(mailOptions);
};

const buildWhatsAppSummary = (request) => {
  return `
*New SomOman Service Request*

*Name:* ${request.fullName}
*Phone:* ${request.phone}
*Location:* ${request.location}
*Service:* ${request.serviceType} - ${request.serviceCategory}
*Preferred:* ${request.preferredDate.toDateString()} at ${request.preferredTime}
*Payment:* ${request.paymentMethod} (${request.paymentStatus})
*Status:* ${request.status}

*Description:*
${request.description || "N/A"}
  `.trim();
};

export { sendAdminNewRequestEmail, buildWhatsAppSummary };
