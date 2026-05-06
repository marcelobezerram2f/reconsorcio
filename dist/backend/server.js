"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const app = (0, express_1.default)();
// 🔥 resolve caminho correto em produção
const rootPath = path_1.default.resolve();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// 📦 FRONTEND (VITE BUILD)
app.use(express_1.default.static(path_1.default.join(rootPath, 'dist')));
// 📧 API
app.post('/api/enviar-email', async (req, res) => {
    try {
        const { nome, telefone, tipo, valorPago, valorEstimado } = req.body;
        const transporter = nodemailer_1.default.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });
        await transporter.sendMail({
            from: '"Simulador" <no-reply@site.com>',
            to: 'seu@email.com',
            subject: 'Nova simulação',
            html: `
<div style="margin:0; padding:20px; background-color:#0f6f3e; font-family: Arial;">
  <div style="max-width:600px; margin:auto; background:#f2f2f2; padding:40px; border-radius:20px; text-align:center;">
    
    <img src="https://exatocalculos.com.br/img/logoRecon2.png" width="85"/>

    <h1 style="font-size:26px; color:#1f2d3d;">Nova Simulação Recebida</h1>

    <p style="color:#6b7b8c;">Confira os dados enviados:</p>

    <div style="text-align:left;">
      <p><strong>Nome:</strong> ${nome}</p>
      <p><strong>Telefone:</strong> ${telefone}</p>
      <p><strong>Tipo:</strong> ${tipo}</p>
      <p><strong>Valor Pago:</strong> R$ ${valorPago}</p>
    </div>

    <div style="margin-top:20px; background:#e6f4ec; padding:20px; border-radius:12px;">
      <p>Valor estimado:</p>
      <h2 style="color:#1fa463;">
        R$ ${valorEstimado === null || valorEstimado === void 0 ? void 0 : valorEstimado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
      </h2>
    </div>

  </div>
</div>
      `,
        });
        res.json({ ok: true });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao enviar email' });
    }
});
// 🔁 SPA fallback (React Router)
app.get('*', (_, res) => {
    res.sendFile(path_1.default.join(rootPath, 'dist/index.html'));
});
// 🚀 START
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
