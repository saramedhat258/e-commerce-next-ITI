import stripe from "@/lib/stripe";
import { ok, err } from "@/lib/utils";

export async function POST(req) {
  try {
    const { amount, currency = "usd", orderId } = await req.json();
    if (!amount || amount <= 0) return err("Invalid amount");

    const intent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // cents
      currency,
      metadata: { orderId: orderId || "" },
      automatic_payment_methods: { enabled: true },
    });

    return ok({ clientSecret: intent.client_secret });
  } catch (e) {
    return err(e.message, 500);
  }
}
