import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  fullname: {
    type: String,
    required: [true, 'Please Enter Your Full Name'],
  },
  email: {
    type: String,
    required: [true, 'Please Enter Your Email'],
    unique: true
  },
  password: {
    type: String,
    required: [true, 'Please Enter Your Email'],
  }
});

export default mongoose.model("User", userSchema);