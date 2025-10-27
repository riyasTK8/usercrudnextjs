import { connectDB } from "@/lib/dbconnect";
import userModel from "@/models/usermodel";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();
    const users = await userModel.find();
    return NextResponse.json({ success: true, message: "Users fetched", data: users });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching users" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const data = await request.json();
    const newUser = await userModel.create(data);
    return NextResponse.json({ success: true, message: "User created", data: newUser }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error creating user" }, { status: 500 });
  }
}




