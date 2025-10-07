import dbConnect from "@/lib/dbConnect";
import Customer from "@/lib/models/Customer";
import Log from "@/lib/models/Log";
import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET;

function getUserFromReq(req){
  const cookie = req.headers.get("cookie") || "";
  const token = cookie.split(";").map(p=>p.trim()).find(p=>p.startsWith("token="))?.split("=")[1];
  if(!token) return null;
  try { return jwt.verify(token, JWT_SECRET); } catch(e){ return null; }
}

export async function PUT(req, { params }){
  try{
    const user = getUserFromReq(req);
    if(!user) return new Response(JSON.stringify({ message: "Unauthorized" }), { status: 401 });
    const data = await req.json();
    await dbConnect();
    const updated = await Customer.findByIdAndUpdate(params.id, data, { new: true });
    await Log.create({ action: "CUSTOMER_UPDATED", user: user.id, customer: updated._id, meta: data });
    return new Response(JSON.stringify(updated), { status: 200 });
  } catch(err){
    return new Response(JSON.stringify({ message: err.message }), { status: 500 });
  }
}

export async function DELETE(req, { params }){
  try{
    const user = getUserFromReq(req);
    if(!user) return new Response(JSON.stringify({ message: "Unauthorized" }), { status: 401 });
    await dbConnect();
    await Customer.findByIdAndDelete(params.id);
    await Log.create({ action: "CUSTOMER_DELETED", user: user.id, customer: params.id });
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch(err){
    return new Response(JSON.stringify({ message: err.message }), { status: 500 });
  }
}
