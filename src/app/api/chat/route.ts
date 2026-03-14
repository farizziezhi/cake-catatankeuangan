import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { message, isCrisis } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      const reply = isCrisis 
        ? "Woi! Uang lu udah tipis masih aja nanya-nanya. Kurangin jajan boba!" 
        : "Ini pesan dari bot: Saya sedang offline karena API Key belum ada. Tapi keuangan kamu aman kok!";
      
      return NextResponse.json({ reply });
    }

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Kamu adalah asisten keuangan bernama Cake. Kondisi keuangan user: ${isCrisis ? 'CRISIS MODE (Pengeluaran boros lebih dari 3 juta)' : 'Aman'}. 
            Jika Crisis Mode, jawab dengan gaya sangat judes, nyindir (roasting), dan menggunakan bahasa gaul yang pedas. Jika user bertobat, tetap roasting.
            Jika tidak, jawab dengan ramah, santai, dan solutif layaknya asisten pribadi profesional yang peduli.
            
            User message: ${message}`
          }]
        }]
      })
    });

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, API Error.";

    return NextResponse.json({ reply });

  } catch (error) {
    return NextResponse.json({ error: 'Failed to process chat' }, { status: 500 });
  }
}
