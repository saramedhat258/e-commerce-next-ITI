import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { sendVerificationEmail } from "@/lib/email";
import { generateToken, ok, err } from "@/lib/utils";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(60),
  email: z.string().email(),
  password: z.string().min(8).max(100),
});

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password } = schema.parse(body);

    await connectDB();

    const existing = await User.findOne({ email });
    if (existing) return err("Email already registered", 409);

    const token = generateToken();
    const expiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

    await User.create({ name, email, password, verifyToken: token, verifyTokenExpiry: expiry });

    await sendVerificationEmail(email, name, token);

    return ok({ message: "Account created. Please check your email to verify." }, 201);
  } catch (e) {
    if (e.name === "ZodError") return err(e.errors[0].message, 422);
    return err(e.message, 500);
  }
}
