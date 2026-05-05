import express from 'express';
import cors from 'cors';
import path from 'path';

import nodemailer from 'nodemailer';

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '../dist')));


app.post('/api/enviar-email', async (req, res) => {
    const { nome, telefone, tipo, valorPago, valorEstimado } = req.body;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
  
      /*  host: 'sandbox.smtp.mailtrap.io',
        port: 2525,
        auth: {
            user: '10c244c65f84e7',
            pass: '76bb5dee914785',
        },*/
    });

    await transporter.sendMail({
        from: '"Simulador" <no-reply@site.com>',
        to: 'seu@email.com',
        subject: 'Nova simulação',
        html: `
     
<div style="margin:0; padding:20px; background-color:#0f6f3e; font-family: Arial, Helvetica, sans-serif;">

  <div style="max-width:600px; margin:auto; background:#f2f2f2; padding:40px; border-radius:20px; text-align:center;">

    <!-- Ícone -->
    <div style="width:70px; height:70px; background:#d8efe1; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 20px auto;">
          <img
            src="https://exatocalculos.com.br/img/logoRecon2.png"
            alt="Restituição Consórcio"
            width="85px"
          />
    </div>

    <!-- Título -->
    <h1 style="margin:0; font-size:26px; color:#1f2d3d; font-weight:700;">
      Nova Simulação Recebida
    </h1>

    <!-- Subtexto -->
    <p style="margin-top:10px; font-size:16px; color:#6b7b8c; line-height:1.5;">
      Confira abaixo os dados enviados pelo cliente:
    </p>

    <!-- Dados -->
    <div style="text-align:left; margin-top:20px; font-size:15px; color:#1f2d3d;">
      <p><strong>Nome:</strong> ${nome}</p>
      <p><strong>Telefone:</strong> ${telefone}</p>
      <p><strong>Tipo:</strong> ${tipo}</p>
      <p><strong>Valor Pago:</strong> R$ ${valorPago}</p>
    </div>

    <!-- Box valor -->
    <div style="margin-top:25px; background:#e6f4ec; border:1px solid #b7e3c8; border-radius:12px; padding:20px; text-align:center;">
      <p style="margin:0; font-size:15px; color:#6b7b8c;">
        Valor estimado:
      </p>
      <p style="margin:10px 0 0 0; font-size:34px; color:#1fa463; font-weight:700;">
        R$ ${valorEstimado?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
      </p>
    </div>

  </div>

</div>
  </div>


    
    `,
    });

    res.json({ ok: true });
});

app.get('*', (_, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(3001, () => {
    console.log('API rodando em http://localhost:3001');
});