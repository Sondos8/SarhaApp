import mongoose, { Schema, model } from "mongoose";
import { roleTypes } from "../../middleware/auth.middleware.js";

export const genderTypes = {
  male: "male",
  female: "female",
};

const userSchema = new Schema(
  {
    userName: {
      type: String,
      require: [true, "Please enter your username"],
      minlength: 3,
      maxlength: 50,
    },

    email: {
      type: String,
      unique: true,
      require: true,
    },

    password: {
      type: String,
      require: true,
    },

    phone: String,

    DOB: Date,

    gender: {
      type: String,
      enum: Object.values(genderTypes), 
      default: genderTypes.male,
    },

    image: String,

    confirmEmail: {
      type: Boolean,
      default: "false",
    },

    role: {
      type: String,
      enum: Object.values(roleTypes),
      default: "user",
    },

    changePasswordTime: Date,

    deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const userModel = mongoose.models.User || model("User", userSchema);

export default userModel;
