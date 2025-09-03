export const config = { api: { bodyParser: { sizeLimit: "25mb" } } };

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const { imageBase64 } = req.body;
    if (!imageBase64) return res.status(400).json({ error: "imageBase64 required" });

    const base64Data = imageBase64.split(",")[1];
    const buffer = Buffer.from(base64Data, "base64");

    const form = new FormData();
    form.append("image", new Blob([buffer], { type: "image/jpeg" }), "upload.jpg");

    const r = await fetch("https://api.vyro.ai/v2/image/enhance", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.IMAGINE_API_KEY}` },
      body: form,
    });

    if (!r.ok) {
      const text = await r.text();
      return res.status(r.status).json({ error: text || "Upscale failed" });
    }

    const arrayBuf = await r.arrayBuffer();
    res.setHeader("Content-Type", "image/jpeg");
    res.status(200).send(Buffer.from(arrayBuf));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Internal error" });
  }
}