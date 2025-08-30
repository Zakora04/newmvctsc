import { Request, Response } from "express";
import { IUser, userModel } from "../model/userModel";
import argon2 from "argon2";

export const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { fullName, email, password, phoneNumber } = req.body;
    if (!fullName || !email || !password || !phoneNumber) {
      res.status(400).json({ message: "All fields are required" });
    }
    const hashPassword = await argon2.hash(password);
    const createUser = await userModel.create({
      fullName,
      email,
      password: hashPassword,
      phoneNumber,
    });
    const checkUserExists = await userModel.findOne({ email });
    if (checkUserExists) {
      res.status(400).json({ message: "User already exists" });
      return;
    }
    res
      .status(200)
      .json({ message: "User created successfully", data: createUser });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body as Pick<IUser, "email" | "password">;
    if (!email || !password) {
      res.status(400).json({ message: "All fields are required" });
    }
    const checkLogin = await userModel.findOne({ email });
    if (!checkLogin) {
      res.status(400).json({ message: "Invalid email" });
      return;
    }
    const isMatch = await argon2.verify(checkLogin.password, password);
    if (!isMatch) {
      res.status(400).json({ message: "Invalid password" });
    }
    res
      .status(200)
      .json({
        message: "Login successful",
        fullName: checkLogin.fullName,
        email: checkLogin.email,
        password: checkLogin.password,
      });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};
export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const getAllUsers = await userModel.find();
    if (!getAllUsers) {
      res.status(404).json({ message: "Users not found" });
    }
    res
      .status(200)
      .json({ message: "Users gotten successfully", data: getAllUsers });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};
export const getOne = async (req: Request, res: Response): Promise<void> => {
  try {
    const getOneUser = await userModel.findById(req.params.id);
    if (!getOneUser) {
      res.status(404).json({ message: "User not found" });
    }
    res
      .status(200)
      .json({ message: "User gotten successfully", data: getOneUser });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};
export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const { fullName, email, password, phoneNumber } =
      req.body as Partial<IUser>;

    const updateUser = await userModel.findByIdAndUpdate(
      req.params.id,
      { fullName, email, password, phoneNumber },
      { new: true }
    );

    if (!updateUser) {
      res.status(404).json({ message: "User not found" });
    }
    res
      .status(200)
      .json({ message: "User updated successfully", data: updateUser });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};
export const deleteAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const deleteAllUser = await userModel.deleteMany();

    if (!deleteAllUser) {
      res.status(404).json({ message: "Users not found" });
    }

    res.status(200).json({ message: "Users deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};
export const deleteOne = async (req: Request, res: Response): Promise<void> => {
  try {
    const deleteOneUser = await userModel.findByIdAndDelete(req.params.id);
    if (!deleteOneUser) {
      res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ message: "An error occurred", err: err.message });
  }
};
