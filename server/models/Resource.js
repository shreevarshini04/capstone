const mongoose = require('mongoose');

const CATEGORIES = ['Rights', 'Scheme', 'Helpline', 'Organization'];

const isValidUrl = (value) => {
  if (!value) return true; // optional field
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: { values: CATEGORIES, message: 'Invalid category' },
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [20, 'Description must be at least 20 characters'],
  },
  contactNumber: {
    type: String,
    trim: true,
    default: '',
    match: [/^$|^[0-9+\-\s()]{3,20}$/, 'Enter a valid contact number'],
  },
  websiteLink: {
    type: String,
    trim: true,
    default: '',
    validate: { validator: isValidUrl, message: 'Enter a valid URL (http or https)' },
  },
  dateAdded: { type: Date, default: Date.now, immutable: true },
});

module.exports = mongoose.model('Resource', resourceSchema);
module.exports.CATEGORIES = CATEGORIES;
