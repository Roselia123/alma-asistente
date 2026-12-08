export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Método no permitido"
    });
  }

  try {
    const { message } = req.body || {};

    if (!message) {
      return res.status(400).json({
        error: "Escribe un mensaje"
      });
    }

    return res.status(200).json({
      reply: "Hola, soy ALMA ❤️. Gracias por confiar en mí. Estoy aquí para escucharte, acompañarte y ayudarte sin juzgarte. Cuéntame un poquito más sobre lo que estás viviendo."
    });

  } catch (error) {
    return res.status(500).json({
      error: "No pude procesar tu mensaje."
    });
  }
}
