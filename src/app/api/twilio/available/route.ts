import { NextResponse } from "next/server";
import twilio from "twilio";

const client = twilio(process.env.TWILIO_SID!, process.env.TWILIO_AUTH_TOKEN!);

export async function GET() {
  try {
    const numbers = await client
      .availablePhoneNumbers("US")
      .local.list({ limit: 20 });

    // Map numbers and add price
    const numbersWithPrice = numbers.map((num) => ({
      friendlyName: num.friendlyName,
      phoneNumber: num.phoneNumber,
      lata: num.lata,
      locality: num.locality,
      rateCenter: num.rateCenter,
      latitude: num.latitude,
      longitude: num.longitude,
      region: num.region,
      postalCode: num.postalCode,
      isoCountry: num.isoCountry,
      addressRequirements: num.addressRequirements,
      beta: num.beta,
      capabilities: num.capabilities,
      price: 9.99, 
    }));

    return NextResponse.json({ numbers: numbersWithPrice });

  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
