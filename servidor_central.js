const express = require("express"); const cors = require("cors"); const app = express(); const PORT = process.env.PORT || 3000;
app.use(cors()); app.use(express.json()); let filaDeComandos = {};
app.get("/", (req, res) => { res.send("<h1>Servidor Central com CORS Online!</h1>"); });
app.get("/api/checar-comando", (req, res) => { const id = req.query.id; if (filaDeComandos[id]) { const cmd = filaDeComandos[id]; delete filaDeComandos[id]; return res.json({ comando: cmd }); } res.json({ status: "Nenhum comando pendente" }); });
app.post("/api/enviar-comando", (req, res) => { const { idAlvo, comandoNativo } = req.body; if (!idAlvo || !comandoNativo) { return res.status(400).json({ erro: "Dados incompletos" }); } filaDeComandos[idAlvo] = comandoNativo; res.json({ status: "Comando na fila" }); });
app.listen(PORT, () => console.log("Servidor rodando na porta " + PORT));
