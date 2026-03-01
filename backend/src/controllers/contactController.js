/**
 * Contact Controller — handles /api/contact form submissions.
 */
const Contact = require("../models/Contact");

// POST /api/contact
const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    // Capture sender IP for abuse tracking (anonymize in prod if needed)
    const ip = req.headers["x-forwarded-for"]?.split(",")[0] || req.socket.remoteAddress;

    const contact = await Contact.create({ name, email, subject, message, ip });

    // In production: trigger email notification here (SES / Nodemailer)
    // await sendNotificationEmail(contact);

    res.status(201).json({
      success: true,
      message: "Message received! I'll get back to you within 24 hours.",
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        submittedAt: contact.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/contact  (Admin protected)
const getContacts = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const contacts = await Contact.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select("-ip -__v") // Hide internal fields
      .lean();

    const total = await Contact.countDocuments(filter);

    res.json({
      success: true,
      count: contacts.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: contacts,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitContact, getContacts };
