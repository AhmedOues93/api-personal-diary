import mongoose from "mongoose";

const entrySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
    },
  imageURL: {
    type: String,
    required: true,

    },  
  
  date: {
    type: Date,
    required: true,
  },

});

const Entry = mongoose.model("Entry", entrySchema);
