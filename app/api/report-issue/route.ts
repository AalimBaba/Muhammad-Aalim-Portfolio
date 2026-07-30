import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    // In a real application, you'd use nodemailer or SendGrid to send an email.
    // For this demonstration, we'll simulate a successful processing delay.
    console.log("Issue Reported:", data);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({ success: true, message: "Issue reported successfully" });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to report issue" },
      { status: 500 }
    );
  }
}
