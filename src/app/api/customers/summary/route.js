import dbConnect from "@/lib/dbConnect";
import Customer from "@/lib/models/Customer";
import Log from "@/lib/models/Log";

export async function GET(){
  await dbConnect();
  const totalCustomers = await Customer.countDocuments();
  const totalMessages = await Log.countDocuments({ action: "SMS_SENT" });
  const totalCalls = await Log.countDocuments({ action: "CALL_INITIATED" });
  const recentLogs = await Log.find({}).sort({ createdAt: -1 }).limit(5).lean();
  return new Response(JSON.stringify({ totalCustomers, totalMessages, totalCalls, recentLogs }), { status: 200 });
}
