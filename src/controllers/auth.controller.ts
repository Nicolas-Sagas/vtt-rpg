import { type Request, type Response } from 'express';
import { AuthService } from '../services/auth.service';
import { registerSchema, loginSchema } from '../schemas/auth.schema';

import { z } from 'zod';

const mensagem = (error: unknown) =>
  error instanceof Error ? error.message : "Erro inesperado.";

const authService = new AuthService();

export class AuthController {
  
  async register(req: Request, res: Response) {
    try {
      // 1. Validação (O Zod explode se estiver errado)
      const data = registerSchema.parse(req.body as unknown);
      
      // 2. Chama o serviço com dados limpos
      const user = await authService.register(data.username, data.email, data.password);
      
      return res.status(201).json(user);
    } catch (error) {
      // Tratamento de erro específico do Zod
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      return res.status(400).json({ message: mensagem(error) });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const data = loginSchema.parse(req.body);
      
      const result = await authService.login(data.email, data.password);
      
      return res.status(200).json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      return res.status(401).json({ message: mensagem(error) });
    }
  }

  async verifyEmail(req: Request, res: Response) {
    try {
      // Pega o token da URL (ex: ?token=xyz123)
      const token = req.query.token as string;

      if (!token) {
        return res.status(400).json({ message: 'Token de verificação ausente.' });
      }

      const result = await authService.verifyEmail(token);
      
      // Em um projeto real, aqui você usaria res.redirect('http://localhost:3000/login-sucesso') 
      // para mandar o cara pro seu Frontend. Por enquanto, devolvemos JSON.
      return res.status(200).json(result);
    } catch (error) {
      return res.status(400).json({ message: mensagem(error) });
    }
  }

}