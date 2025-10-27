import { connectDB } from "@/lib/dbconnect";
import userModel from "@/models/usermodel";
import { NextResponse } from "next/server";

export async function DELETE(
request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params; 

    await connectDB()

    const deleteuser = await userModel.findByIdAndDelete(id);


    return NextResponse.json({ message: "user deleted successfully" });
  } catch (error) {
    console.log(error);
    
  }
}



export async function PUT(
 request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await context.params;

  
    const { name, age, phone } = await request.json();

    
    const updateuser = await userModel.findByIdAndUpdate(
      id,
      { name, age, phone },
    );

    if (!updateuser) {
      return NextResponse.json({ message: "no user found" }, { status: 404 });
    }

 
    return NextResponse.json(updateuser, { status: 200 });
  } catch (error) {
    console.error("Error updat user:", error);
    return NextResponse.json(
      { message: "Error updating user" },
      { status: 500 }
    );
  }
}


export async function GET(
request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params; 

    await connectDB()

    const findsingleuser = await userModel.findById(id)


    return NextResponse.json({ message: "user found successfully",findsingleuser });
  } catch (error) {
    console.log(error);
    
  }
}
