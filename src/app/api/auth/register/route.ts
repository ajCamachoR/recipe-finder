import { NextResponse } from "next/server";
import { registerUser } from "@/controllers/authController";
import { connectDB } from "@/config/dataBase";

export async function POST(req: Request) {
  await connectDB();

  try {
    const { name, email, password } = await req.json();

    const result = await registerUser(name, email, password);

    if (!result.success) {
      return NextResponse.json({ message: result.message }, { status: 400 });
    }

    return NextResponse.json({ message: result.message }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
