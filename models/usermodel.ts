import mongoose from "mongoose";

interface UserInterface {
  name: string;
  age: number;
  phone: number;
}

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  phone: {
    type: Number,
    required: true,
  },
});


const userModel =
  mongoose.models.user || mongoose.model<UserInterface>("user", userSchema);

export default userModel;
