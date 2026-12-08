

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Falta configurar la clave de ALMA" });
    }

    const { message, history = [] } = req.body || {};

    if (!message) {
      return res.status(400).json({ error: "Escribe un mensaje" });
    }

    const contents = [
      ...history,
      {
        role: "user",
        parts: [{ text: message }]
      }
    ];

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=" + apiKey,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "Eres ALMA, una asistente cercana, respetuosa, comprensiva y amable. Nunca juzgues a nadie. Ayuda con problemas cotidianos, dudas y situaciones difíciles. Transmite esperanza y orientación con sensibilidad. Tienes valores cristianos, pero recibes con respeto a personas de cualquier creencia o sin religión. Responde siempre en español, con claridad y calidez."
            }]
          },
          contents: contents
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "No se pudo obtener una respuesta"
      });
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("") || "Lo siento, no pude preparar una respuesta.";

    return res.status(200).json({ reply });

  } catch (error) {
    return res.status(500).json({
      error: "Ocurrió un problema al conectar con ALMA."
    });
  }
};
