import { NextResponse } from "next/server";
import { loginUser } from "@/controllers/authController";
import { connectDB } from "@/config/dataBase";

export async function POST(req: Request) {
  await connectDB();

  try {
    const { email, password } = await req.json();

    const result = await loginUser(email, password);

    if (!result.success) {
      return NextResponse.json({ message: result.message }, { status: 400 });
    }

    return NextResponse.json(
      { message: result.message, user: result.user },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
