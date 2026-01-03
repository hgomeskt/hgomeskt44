import express from "express";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Health check (Railway usa isso pra ver se ta vivo)
app.get("/", (req, res) => {
  res.status(200).send("44Trade Bot ONLINE ✅");
});

// Endpoint do TradingView (webhook)
app.post("/webhook/tradingview", (req, res) => {
  const data = req.body;

  console.log("📩 TradingView webhook recebido:", JSON.stringify(data));

  // aqui depois a gente:
  // 1) valida payload
  // 2) salva no Base44
  // 3) dispara no Telegram/Copilot (PRO/PRO MAX)
  res.status(200).json({ ok: true });
});

// Apenas pra provar que o robo "respira" sozinho
setInterval(() => {
  console.log("🤖 44Trade Bot rodando... (heartbeat)");
}, 60_000);

app.listen(PORT, () => {
  console.log(`🚀 44Trade Bot iniciado na porta ${PORT}`);
});
