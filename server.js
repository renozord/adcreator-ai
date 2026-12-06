import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.get("/api/status", (_req, res) => {
  res.json({ configured: Boolean(process.env.OPENAI_API_KEY) });
});

app.post("/api/ad-copy", async (req, res) => {
  try {
    const { product, audience, platform, tone, offer, language } = req.body;
    if (!product?.trim()) return res.status(400).json({ error: "Escribe qué producto o servicio quieres anunciar." });
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "Falta configurar OPENAI_API_KEY en el archivo .env." });

    const response = await client.responses.create({
      model: process.env.TEXT_MODEL || "gpt-6.2-sol",
      instructions: `Eres un director creativo y especialista en publicidad digital en español. Crea anuncios claros, atractivos y honestos. No inventes características, precios, descuentos, garantías ni resultados. Si faltan datos, no los afirmes. Devuelve: 3 titulares, texto principal, llamada a la acción, hashtags y una idea visual. Usa formato legible con encabezados.`,
      input: `Producto/servicio: ${product}
Público objetivo: ${audience || "Público general"}
Plataforma: ${platform || "Instagram"}
Tono: ${tone || "Profesional"}
Oferta/datos confirmados: ${offer || "No se ha indicado ninguna oferta"}
Idioma: ${language || "Español"}`
    });
    res.json({ result: response.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo generar el anuncio. Comprueba la clave API y vuelve a intentarlo." });
  }
});

app.post("/api/ad-image", async (req, res) => {
  try {
    const { product, style, format, extra } = req.body;
    if (!product?.trim()) return res.status(400).json({ error: "Indica el producto o servicio." });
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "Falta configurar OPENAI_API_KEY en el archivo .env." });

    const dimensions = format === "story" ? "1024x1536" : format === "landscape" ? "1536x1024" : "1024x1024";
    const prompt = `Crea una imagen publicitaria comercial de alta calidad para: ${product}.
Estilo visual: ${style || "fotografía de producto moderna y premium"}.
Formato: ${format || "cuadrado"}. Composición limpia, iluminación profesional, producto como protagonista, espacio visual para añadir texto después. No inventes logotipos ni marcas. Evita texto legible dentro de la imagen.
Detalles adicionales: ${extra || "Ninguno"}.`;
    const image = await client.images.generate({
      model: process.env.IMAGE_MODEL || "gpt-image-2.6-flare",
      prompt,
      size: dimensions,
      quality: "medium"
    });
    res.json({ image: `data:image/png;base64,${image.data[0].b64_json}` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo crear la imagen. Revisa el acceso al modelo de imágenes y vuelve a intentarlo." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`AdCreator AI disponible en http://localhost:${port}`));