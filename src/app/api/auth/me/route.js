import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET;
import dbConnect from "@/lib/dbConnect";
import User from "@/lib/models/User";

export async function GET(req){
  try {
    const cookie = req.headers.get("cookie") || "";
    const token = cookie.split(";").map(p=>p.trim()).find(p=>p.startsWith("token="))?.split("=")[1];
    if(!token) return new Response(JSON.stringify({ user: null }), { status: 200 });

    const decoded = jwt.verify(token, JWT_SECRET);
    await dbConnect();
    const user = await User.findById(decoded.id).select("-passwordHash").lean();
    return new Response(JSON.stringify({ user }), { status: 200 });
  } catch(err){
    return new Response(JSON.stringify({ user: null }), { status: 200 });
  }
}
