import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { ok, err } from "@/lib/utils";
import { z } from "zod";

const schema = z.object({ token: z.string(), password: z.string().min(8) });

export async function POST(req) {
  try {
    const { token, password } = schema.parse(await req.json());
    await connectDB();
    const user = await User.findOne({ resetToken: token, resetTokenExpiry: { $gt: new Date() } }).select("+resetToken +resetTokenExpiry");
    if (!user) return err("Invalid or expired reset token", 400);
    user.password = password;
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();
    return ok({ message: "Password updated. Please sign in." });
  } catch (e) {
    if (e.name === "ZodError") return err(e.errors[0].message, 422);
    return err(e.message, 500);
  }
}
