import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messages, systemPrompt } = body;

    // For the MVP, we are not using an actual AI model.
    // We will just return a simple, hardcoded response.
    // We log the received data to simulate that it's being processed.
    console.log('API Route received:', {
      messageCount: messages.length,
      lastMessage: messages[messages.length - 1],
      systemPrompt,
    });

    const aiReplies = [
      "うん、それで？",
      "もっと聞かせて！",
      "へぇ〜、そうなんだ！",
      "すごいね！",
      "面白い！",
      "（笑）",
    ];

    const randomReply = aiReplies[Math.floor(Math.random() * aiReplies.length)];

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return NextResponse.json({ reply: randomReply });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'An error occurred processing your request.' }, { status: 500 });
  }
}
