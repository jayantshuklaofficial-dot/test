import dbConnect from "@/lib/dbConnect";
import Log from "@/lib/models/Log";

export async function GET(){
  await dbConnect();
  const logs = await Log.find({}).sort({ createdAt: -1 }).limit(100).populate("user", "name email").lean();
  return new Response(JSON.stringify(logs), { status: 200 });
}
