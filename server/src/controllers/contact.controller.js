import Contact from "../models/Contact.js";
import logger from "../utils/logger.js";

/**
 * @desc    Create Contact Message
 * @route   POST /api/contact
 */
export const createContact = async (req, res, next) => {
  try {
    const contact = await Contact.create(req.body);

    logger.info(`New contact submitted by ${contact.email}`);

    res.status(201).json({
      success: true,
      message: "Contact message submitted successfully.",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get All Contacts (with pagination and search)
 * @route   GET /api/contact
 */
export const getAllContacts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const query = {};
    if (search) {
      const regex = new RegExp(search.trim(), "i");
      query.$or = [
        { name: regex },
        { email: regex },
        { subject: regex },
      ];
    }

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    const total = await Contact.countDocuments(query);
    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      data: contacts,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update Contact Read Status
 * @route   PATCH /api/contact/:id/read
 */
export const updateContactReadStatus = async (req, res, next) => {
  try {
    const { isRead } = req.body;

    if (typeof isRead !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isRead must be a boolean.",
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found.",
      });
    }

    logger.info(`Contact ${req.params.id} marked as ${isRead ? "read" : "unread"}`);

    res.status(200).json({
      success: true,
      message: `Contact marked as ${isRead ? "read" : "unread"} successfully.`,
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get Contact Stats (Total, Today, Unread)
 * @route   GET /api/contact/stats
 */
export const getContactStats = async (req, res, next) => {
  try {
    const total = await Contact.countDocuments();

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const today = await Contact.countDocuments({
      createdAt: { $gte: startOfToday },
    });

    const unread = await Contact.countDocuments({
      isRead: false,
    });

    res.status(200).json({
      success: true,
      data: {
        total,
        today,
        unread,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete Contact
 * @route   DELETE /api/contact/:id
 */
export const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found.",
      });
    }

    logger.info(`Contact deleted : ${req.params.id}`);

    res.status(200).json({
      success: true,
      message: "Contact deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};