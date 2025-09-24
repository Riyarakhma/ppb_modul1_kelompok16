import { MedicationModel } from "../models/medicationModel.js";
export const MedicationController = {

     async getAll(req, res) {
    try {
      const search = req.query.search || "";
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const meds = await MedicationModel.getAll({ search, page, limit });
      res.json(meds);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
async getById(req, res) {
try {
const med = await MedicationModel.getById(req.params.id);
res.json(med);
} catch (err) {
res.status(404).json({ error: err.message });
}
},
async create(req, res) {
try {
const med = await MedicationModel.create(req.body);
res.status(201).json(med);
} catch (err) {
res.status(400).json({ error: err.message });
}
},
async update(req, res) {
try {
const med = await MedicationModel.update(req.params.id, req.body);
res.json(med);
} catch (err) {
res.status(400).json({ error: err.message });
}
},
async remove(req, res) {
try {
await MedicationModel.remove(req.params.id);
res.json({ message: "Deleted successfully" });
} catch (err) {
res.status(400).json({ error: err.message });
}
},

async Total(req, res) {
    try {
      const total = await MedicationModel.Total();
      res.json({ total });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },


};