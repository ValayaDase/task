import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6
    },
    role: {
      type: String,
      enum: ['admin', 'instructor'],
      default: 'instructor'
    },
    phone: {
      type: String,
      trim: true
    },
    expertise: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

/**
 * Hash password before saving.
 * Uses async pre hook with NO `next` parameter, so there is no
 * `next is not a function` issue when seeding or saving.
 */
userSchema.pre('save', async function () {
  // `this` is the document
  if (!this.isModified('password')) return; // nothing to do

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare password method
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;
