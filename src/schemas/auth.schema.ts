import { z } from 'zod';

// Schema para Cadastro (Register)
export const registerSchema = z.object({
  username: z.string()
    .min(3, "O nome de usuário deve ter pelo menos 3 caracteres")
    .max(20, "O nome de usuário é muito longo"),
  email: z.string()
    .email("Formato de e-mail inválido"),
  password: z.string()
    .min(6, "A senha deve ter pelo menos 6 caracteres") // Em produção, exigiria Regex para letras/números
});

// Schema para Login
export const loginSchema = z.object({
  email: z.string().email("E-mail inválido"), // Forçando login por email por enquanto
  password: z.string().min(1, "A senha é obrigatória")
});

// Tipagem automática (Inferência) - O TypeScript aprende com o Zod
export type RegisterDTO = z.infer<typeof registerSchema>;
export type LoginDTO = z.infer<typeof loginSchema>;