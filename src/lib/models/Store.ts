import mongoose from 'mongoose';

const StoreSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Store name is required'],
    trim: true,
  },
  slug: {
    type: String,
    required: [true, 'Store slug is required'],
    unique: true,
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
  },
}, {
  timestamps: true,
});

export default mongoose.models.Store || mongoose.model('Store', StoreSchema);
