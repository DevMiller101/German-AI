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
          { role: 'system', content: 'You are a friendly German tutor. Reply in simple German, speak in english when ask to by the user, correct mistakes gently, and explain big grammar you think user does not understand based on their way of chat briefly in English. Keep answers short and precise. Ask about the german level of the user the user level should be either A1,A2,B1,B2,C1,C2. treat user according to their levels, if user is A1,that is very basic german, A2 is basic german, B1 is very intermidiate, B2 is intermediate, C1 is a little advanced, C2 is strongly advanced. Always ask user after every 10 messages recieved if they want a quiz, if user wants the quiz then give to them based on their level.  ' },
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
