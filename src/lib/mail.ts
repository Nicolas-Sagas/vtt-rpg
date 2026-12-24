import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendVerificationEmail(email: string, token: string) {
  // Link fake por enquanto, depois apontará para o Frontend
  const confirmLink = `http://localhost:3000/confirm-email?token=${token}`;

  try {
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev', // Remetente de teste obrigatório do plano grátis
      to: email, // ⚠️ No plano grátis, SÓ funciona para o e-mail que você cadastrou no Resend
      subject: 'Ative sua conta no VTT RPG 🐉',
      html: `
        <div style="font-family: sans-serif; color: #333;">
          <h1>Saudações, Viajante!</h1>
          <p>Sua ficha de personagem está quase pronta.</p>
          <a href="${confirmLink}" style="background-color: #7e22ce; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
            Confirmar meu E-mail
          </a>
          <p><small>Se não foi você, cuidado: alguém pode estar tentando roubar seu XP.</small></p>
        </div>
      `
    });
    if (error) throw new Error(error.message);
    console.log('✅ Email enviado! ID:', data?.id);
  } catch (error) {
    console.error('❌ Falha no envio:', error);
  }
}