import { NextResponse } from "next/server";
import twilio from "twilio";
import Log from "@/lib/models/Log";
import dbConnect from "@/lib/dbConnect";

const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER } = process.env;

export async function POST(req) {
  try {
    const { to, text } = await req.json();
    if (!to || !text) return NextResponse.json({ message: "Missing to/text" }, { status: 400 });

    const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);

    const message = await client.messages.create({
      body: text,
      from: TWILIO_PHONE_NUMBER,
      to,
    });

    // Log SMS in DB without user
    await dbConnect();
    await Log.create({ action: "SMS_SENT", meta: { to, text, sid: message.sid } });

    return NextResponse.json({ ok: true, sid: message.sid });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}
