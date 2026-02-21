import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendVerificationEmail } from "../lib/mail";
const JWT_SECRET = process.env.JWT_SECRET || "segredo_padrao_dev"; // Em prod, isso VEM do .env

const prisma = new PrismaClient();

export class AuthService {
  // --- REGISTRO (Agora cria User + Account juntos) ---
  async register(username: string, email: string, password: string) {
    // 1. Verifica se o email já existe no banco (busca rápida)
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new Error("E-mail já está em uso.");
    }

    // 2. Hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. A TRANSAÇÃO (O Pulo do Gato 🐈‍⬛)
    // O Prisma garante que essas duas operações rodem juntas.
    const user = await prisma.$transaction(async (tx: any) => {
      // A. Cria o perfil do usuário
      const newUser = await tx.user.create({
        data: {
          username,
          email,
          image: null, // Pode vir do Gravatar no futuro
        },
      });

      // B. Cria a credencial de acesso (Senha)
      await tx.account.create({
        data: {
          userId: newUser.id,
          type: "credentials",
          provider: "email", // Identificador do método
          providerAccountId: email, // No login por email, o ID é o próprio email
          passwordHash: hashedPassword,
        },
      });

      // Geração do Token de Verificação (simples)
      const verificationToken = jwt.sign(
        { email },
        process.env.JWT_SECRET || "segredo",
        { expiresIn: "1h" },
      );

      // 👇 ADICIONE ISSO AQUI: A Gambiarra Útil para o WhatsApp
      const confirmLink = `http://localhost:3333/confirm-email?token=${verificationToken}`;
      console.log(`\n=================================================`);
      console.log(`🔗 [LINK DE ATIVAÇÃO] Copie e mande pro jogador:`);
      console.log(`${confirmLink}`);
      console.log(`=================================================\n`);

      sendVerificationEmail(email, verificationToken); // Mantemos isso pra quando for pro ar

      return newUser;
    });

    return user;
  }

  // --- LOGIN (Agora busca a senha na tabela Account) ---
  async login(email: string, password: string) {
    // 1. Busca o usuário
    const user = await prisma.user.findUnique({
      where: { email },
      include: { accounts: true }, // Traz as contas juntas!
    });

    if (!user) {
      throw new Error("Credenciais inválidas"); // Nunca diga "usuário não encontrado" por segurança
    }

    // 2. Procura a conta do tipo "email/senha"
    const account = user.accounts.find((acc) => acc.provider === "email");

    if (!account || !account.passwordHash) {
      throw new Error(
        "Este usuário deve logar com Google/Social (não tem senha cadastrada).",
      );
    }

    // 3. Compara a senha com o hash da Account
    const isPasswordValid = await bcrypt.compare(
      password,
      account.passwordHash,
    );

    if (!isPasswordValid) {
      throw new Error("Credenciais inválidas");
    }

    // 4. Gera o Token
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: "1d",
    });

    return { user, token };
  }

  // --- VERIFICAÇÃO DE E-MAIL ---
  async verifyEmail(token: string) {
    try {
      // 1. Tenta abrir o token (Se for falso ou expirado, o jwt.verify explode um erro na hora)
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'segredo') as { email: string };

      // 2. Busca o usuário para garantir que ele existe
      const user = await prisma.user.findUnique({ where: { email: decoded.email } });
      
      if (!user) throw new Error('Usuário não encontrado.');
      if (user.emailVerified) throw new Error('Esta conta já está ativada.');

      // 3. Atualiza o banco (Coloca a data de agora no emailVerified)
      await prisma.user.update({
        where: { email: decoded.email },
        data: { emailVerified: new Date() }
      });

      return { message: 'E-mail verificado com sucesso! Acesso liberado.' };
    } catch (error) {
      // Se o token foi adulterado ou passou de 1 hora
      throw new Error('Link de verificação inválido ou expirado.');
    }
  }

}
