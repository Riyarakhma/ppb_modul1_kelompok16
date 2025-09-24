import express from "express";
import { MedicationController } from "../controllers/medicationController.js";

const router = express.Router();

// Endpoint untuk mendapatkan total data obat
router.route("/").get(MedicationController.Total);

export default router;
