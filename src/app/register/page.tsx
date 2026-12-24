'use client'; // Obrigatório no Next.js App Router para componentes que usam estado e cliques

import { useState } from 'react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Lida com a digitação nos campos
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // A função que bate na sua API (O Thunder Client em formato de código)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Impede a página de recarregar
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://26.108.133.249:3333/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = (await response.json()) as {
        message?: string;
        errors?: { message: string }[];
      };

      if (!response.ok) {
        // Se a API retornou 400 (Zod) ou 401 (E-mail já existe)
        throw new Error(data.message ?? data.errors?.[0]?.message ?? 'Erro ao cadastrar');
      }

      setMessage('Sucesso! Verifique seu terminal (ou e-mail) para ativar a conta.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Erro ao cadastrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-900 text-white">
      <div className="w-full max-w-md rounded-lg bg-zinc-800 p-8 shadow-lg">
        <h1 className="mb-6 text-2xl font-bold">Criar Ficha de Aventureiro</h1>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-sm text-zinc-400">Nome de Usuário</label>
            <input 
              type="text" name="username" value={formData.username} onChange={handleChange}
              className="w-full rounded bg-zinc-700 p-2 text-white outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-zinc-400">E-mail</label>
            <input 
              type="email" name="email" value={formData.email} onChange={handleChange}
              className="w-full rounded bg-zinc-700 p-2 text-white outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-zinc-400">Senha</label>
            <input 
              type="password" name="password" value={formData.password} onChange={handleChange}
              className="w-full rounded bg-zinc-700 p-2 text-white outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="mt-4 rounded bg-purple-600 p-2 font-bold transition hover:bg-purple-700 disabled:opacity-50"
          >
            {loading ? 'Forjando...' : 'Cadastrar'}
          </button>

          {message && (
            <p className={`mt-4 text-sm ${message.includes('Sucesso') ? 'text-green-400' : 'text-red-400'}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}