export default async (req) => {
  try {
    const { message } = await req.json();
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + process.env.GROQ_API_KEY
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          { role: 'system', content: 'You are a friendly German tutor for an English speaker. Reply mainly in simple German, correct mistakes gently, and explain grammar briefly in English when needed. Keep answers short.' },
          { role: 'user', content: message }
        ]
      })
    });
    const data = await r.json();
    if (!r.ok) return Response.json({ error: JSON.stringify(data) }, { status: 500 });
    return Response.json({ reply: data.choices[0].message.content });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
};
