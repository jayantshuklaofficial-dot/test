import { NextResponse } from "next/server";
import twilio from "twilio";
import Log from "@/lib/models/Log";
import dbConnect from "@/lib/dbConnect";

const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER } = process.env;

export async function POST(req) {
  try {
    const { to } = await req.json();
    if (!to) return NextResponse.json({ message: "Missing number" }, { status: 400 });

    const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);

    // Make the call with TwiML
    await client.calls.create({
      to,
      from: TWILIO_PHONE_NUMBER,
      twiml: '<Response><Say voice="alice">Hello from Mini CRM! This is a test call.</Say></Response>',
    });

    // Log the call without user
    await dbConnect();
    await Log.create({ action: "CALL_INITIATED", meta: { to } });

    return NextResponse.json({ ok: true, message: "Call initiated" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}
