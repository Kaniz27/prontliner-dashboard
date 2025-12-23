import { NextResponse } from "next/server";
import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID!;
const authToken = process.env.TWILIO_AUTH_TOKEN!;
const client = twilio(accountSid, authToken);

export async function GET() {
  try {
    // Search for available numbers
    const numbers = await client.availablePhoneNumbers("US").local.list({
      areaCode: 123, // Change to your desired area code
      limit: 1,
    });

    if (!numbers.length) return NextResponse.json({ number: null });

    // Purchase the first available number
    const purchasedNumber = await client.incomingPhoneNumbers.create({
      phoneNumber: numbers[0].phoneNumber,
    });

    return NextResponse.json({ number: purchasedNumber.phoneNumber });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to buy number" }, { status: 500 });
  }
}
