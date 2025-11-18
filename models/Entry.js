
import mongoose from "mongoose";

const entrySchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  imageUrl: { type: String, required: true },
  date: { type: Date, required: true },
});

const Entry = mongoose.model("Entry", entrySchema);

export default Entry;
