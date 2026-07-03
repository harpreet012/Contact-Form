import { Router } from "express";
import {
  createContact,
  deleteContact,
  getAllContacts,
  updateContactReadStatus,
  getContactStats,
} from "../controllers/contact.controller.js";
import validate from "../middlewares/validate.middleware.js";
import contactLimiter from "../middlewares/rateLimit.middleware.js";
import contactSchema from "../schemas/contact.schema.js";
import auth from "../middlewares/auth.middleware.js";

const router = Router();

// Submit contact form - Public
router.post("/", contactLimiter, validate(contactSchema), createContact);

// Admin contact routes - Protected
router.get("/stats", auth, getContactStats);
router.get("/", auth, getAllContacts);
router.patch("/:id/read", auth, updateContactReadStatus);
router.delete("/:id", auth, deleteContact);

export default router;