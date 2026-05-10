import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { sendPasswordResetEmail } from "@/lib/email";
import { generateToken, ok, err } from "@/lib/utils";

export async function POST(req) {
  try {
    const { email } = await req.json();
    if (!email) return err("Email required");
    await connectDB();
    const user = await User.findOne({ email });
    // Always return success to avoid user enumeration
    if (user && user.isVerified) {
      const token = generateToken();
      user.resetToken = token;
      user.resetTokenExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1h
      await user.save();
      await sendPasswordResetEmail(email, user.name, token);
    }
    return ok({ message: "If that email exists, a reset link has been sent." });
  } catch (e) {
    return err(e.message, 500);
  }
}
