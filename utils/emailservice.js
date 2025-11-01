const nodemailer = require('nodemailer');

// Create transporter (using Gmail as example)
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS // Use app password for Gmail
  }
});

// Email templates
const emailTemplates = {
  followUp: (personName, nextVisitDate) => ({
    subject: `Follow-up Reminder: ${personName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3b82f6;">Ministry Assistant Follow-up</h2>
        <p>Hello,</p>
        <p>This is a reminder to follow up with <strong>${personName}</strong>.</p>
        <p><strong>Scheduled follow-up:</strong> ${nextVisitDate}</p>
        <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0;">Don't forget to prepare for your ministry visit!</p>
        </div>
        <p>Blessings,<br>Ministry Assistant</p>
      </div>
    `
  }),
  studyReminder: (personName, nextStudyDate) => ({
    subject: `Bible Study Reminder: ${personName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #10b981;">Bible Study Reminder</h2>
        <p>Hello,</p>
        <p>You have a Bible study scheduled with <strong>${personName}</strong>.</p>
        <p><strong>Next study:</strong> ${nextStudyDate}</p>
        <div style="background: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0;">Prepare your study materials and pray for guidance!</p>
        </div>
        <p>Blessings,<br>Ministry Assistant</p>
      </div>
    `
  }),
  monthlyReport: (stats) => ({
    subject: 'Monthly Ministry Report',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8b5cf6;">Monthly Ministry Report</h2>
        <p>Here's your ministry activity summary for the month:</p>
        <div style="background: #faf5ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #7c3aed;">Statistics</h3>
          <p><strong>Total Hours:</strong> ${stats.hours}</p>
          <p><strong>Placements:</strong> ${stats.placements}</p>
          <p><strong>Return Visits:</strong> ${stats.visits}</p>
          <p><strong>Bible Studies:</strong> ${stats.studies}</p>
        </div>
        <p>Keep up the great work in the ministry!</p>
        <p>Blessings,<br>Ministry Assistant</p>
      </div>
    `
  })
};

const sendEmail = async (to, templateType, data) => {
  try {
    const template = emailTemplates[templateType](...data);
    
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: to,
      subject: template.subject,
      html: template.html
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${to}`);
    return true;
  } catch (error) {
    console.error('Email error:', error);
    return false;
  }
};

module.exports = { sendEmail };