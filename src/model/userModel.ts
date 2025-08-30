// import mongoose, { model, Schema } from "mongoose";

// export interface IUser extends Document {
//   fullName: string;
//   email: string;
//   password: string;
//   phoneNumber: string;
// }

// const userSchema = new mongoose.Schema<IUser>({
//   fullName: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   phoneNumber: { type: String, required: true },
// });

// export const userModel = mongoose.model<IUser>("myUsers", userSchema);

import mongoose from "mongoose";

export interface IUser extends Document {
  fullName: string;
  email: string;
  password: string;
  phoneNumber: string;
}
const userSchema = new mongoose.Schema<IUser>({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  phoneNumber: { type: String, required: true },
});

export const userModel = mongoose.model<IUser>("myuser", userSchema);
