import express from "express";
import Entry from "../models/Entry.js";

const router = express.Router();


//GET entries
router.get("/", async (req, res) => {
  try {
    const entries = await Entry.find();
    res.json(entries);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving entries" });
  }
});

//POST entry
router.post("/", async (req, res) => {
      try {
        const entry = new Entry(req.body);
        await entry.save();
        res.status(201).json({ message: "Entry created successfully" });
      } catch (err) {
        res.status(500).json({ message: "Error creating entry" });
      }
    });
    

 
    // delete entry
    router.delete("/:id", async (req, res) => {
      try {
        const entry = await Entry.findByIdAndDelete(req.params.id);
        if (!entry) {
          return res.status(404).json({ message: "Entry not found" });
        }
        res.json({ message: "Entry deleted successfully" });
      } catch (err) {
        res.status(500).json({ message: "Error deleting entry" });
      }
    });


    export default router;