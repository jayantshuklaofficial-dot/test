import dbConnect from "@/lib/dbConnect";
import Customer from "@/lib/models/Customer";
import Log from "@/lib/models/Log";

export async function GET(req) {
  await dbConnect();
  const customers = await Customer.find({}).sort({ createdAt: -1 }).lean();
  return new Response(JSON.stringify(customers), { status: 200 });
}

export async function POST(req) {
  try {
    const data = await req.json();
    await dbConnect();

    // Create customer
    const c = await Customer.create({ ...data });

    // Log the creation (no user required)
    await Log.create({
      action: "CUSTOMER_CREATED",
      customer: c._id,
      meta: { name: c.name },
    });

    return new Response(JSON.stringify(c), { status: 201 });
  } catch (err) {
    console.error("Add customer error:", err);
    return new Response(JSON.stringify({ message: err.message }), { status: 500 });
  }
}
