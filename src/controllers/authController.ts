import { User } from "@/models/User";
import { IUser } from "@/types/user";
import bcrypt from "bcryptjs";

/**
 * Handles user registration
 */
export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return { success: false, message: "User already exists" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser: Partial<IUser> = {
      name,
      email,
      password: hashedPassword,
    };

    await User.create(newUser);

    return { success: true, message: "User registered successfully" };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
};

/**
 * Handles user login
 */
export const loginUser = async (email: string, password: string) => {
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return { success: false, message: "User not found" };
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return { success: false, message: "Invalid credentials" };
    }

    return {
      success: true,
      message: "Login successful",
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
};
