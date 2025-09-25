import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  points: { type: Number, default: 0 },
  badges: [{
    name: String,
    description: String,
    icon: String,
    dateEarned: Date
  }]
}, { timestamps: true });

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// --- THIS IS THE CORRECTED FUNCTION ---
// It now correctly handles both creating new users and updating existing ones.
userSchema.pre('save', async function (next) {
  // If the password field is not being changed, just proceed.
  if (!this.isModified('password')) {
    return next();
  }

  // If the password IS being changed (like during registration), hash it first.
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next(); // <-- This line tells Mongoose to continue with the save operation.
});

const User = mongoose.model('User', userSchema);
export default User;