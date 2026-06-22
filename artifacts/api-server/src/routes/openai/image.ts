import { Router } from "express";
import { generateImageBuffer } from "@workspace/integrations-openai-ai-server/image";

const router = Router();

router.post("/generate-image", async (req, res) => {
  const { prompt, aspectRatio } = req.body as { prompt?: string; aspectRatio?: string };

  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    res.status(400).json({ error: "prompt is required" });
    return;
  }

  const sizeMap: Record<string, "1024x1024" | "1536x1024" | "1024x1536"> = {
    "1:1":   "1024x1024",
    "16:9":  "1536x1024",
    "9:16":  "1024x1536",
    "4:3":   "1536x1024",
    "3:4":   "1024x1536",
  };
  const size = sizeMap[aspectRatio ?? "16:9"] ?? "1536x1024";

  const buffer = await generateImageBuffer(prompt.trim(), size);
  const b64 = buffer.toString("base64");
  res.json({ b64_json: b64 });
});

export default router;
