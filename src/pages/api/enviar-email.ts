import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  const { nome, telefone, tipo, valorPago, valorEstimado } = req.body;

  const transporter = nodemailer.createTransport({
    host: 'sandbox.smtp.mailtrap.io',
    port: 2525,
    auth: {
      user: '10c244c65f84e7',
      pass: '76bb5dee914785',
    },
  });

  const html = `
  <div style="font-family: Arial; background:#f5f5f5; padding:20px">
    <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:12px; padding:30px">
      
      <h2 style="color:#16a34a; text-align:center;">
        Nova Simulação Recebida
      </h2>

      <p><strong>Nome:</strong> ${nome}</p>
      <p><strong>Telefone:</strong> ${telefone}</p>
      <p><strong>Tipo:</strong> ${tipo}</p>
      <p><strong>Valor Pago:</strong> R$ ${valorPago}</p>

      <div style="margin-top:20px; padding:20px; background:#ecfdf5; border-radius:10px; text-align:center">
        <p style="margin:0; color:#555">Valor estimado:</p>
        <h1 style="color:#16a34a;">
          R$ ${valorEstimado?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </h1>
      </div>

    </div>
  </div>
  `;

  await transporter.sendMail({
    from: '"Simulador" <no-response@m2fsolucoes.com>',
    to: 'marcelo.bezerra@m2fsolucoes.com',
    subject: 'Nova simulação recebida',
    html,
  });

  res.status(200).json({ ok: true });
}