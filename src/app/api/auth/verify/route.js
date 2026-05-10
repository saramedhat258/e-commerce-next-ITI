import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { ok, err } from "@/lib/utils";

export async function POST(req) {
  try {
    const { token } = await req.json();
    if (!token) return err("Token required");

    await connectDB();
    const user = await User.findOne({ verifyToken: token, verifyTokenExpiry: { $gt: new Date() } }).select("+verifyToken +verifyTokenExpiry");
    if (!user) return err("Invalid or expired token", 400);

    user.isVerified = true;
    user.verifyToken = undefined;
    user.verifyTokenExpiry = undefined;
    await user.save();

    return ok({ message: "Email verified. You can now sign in." });
  } catch (e) {
    return err(e.message, 500);
  }
}
