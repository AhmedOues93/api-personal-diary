
import mongoose from "mongoose";

// Schema
const entrySchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  imageUrl: { type: String, required: true },
  date: { type: Date, required: true },
});
// Model
const Entry = mongoose.model("Entry", entrySchema);

export default Entry;
