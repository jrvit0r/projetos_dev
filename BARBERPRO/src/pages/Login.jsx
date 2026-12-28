import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Scissors, Mail, Lock } from 'lucide-react'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Simulação de login (em produção, fazer chamada à API)
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find(u => u.email === email && u.password === password)

    if (user) {
      const { password, ...userWithoutPassword } = user
      onLogin(userWithoutPassword)
      navigate(user.role === 'client' ? '/client/dashboard' : user.role === 'barber' ? '/barber/dashboard' : '/admin/dashboard')
    } else {
      setError('Email ou senha inválidos')
    }
  }

  // Função para login rápido de demonstração
  const quickLogin = (role) => {
    const demoUsers = {
      client: { id: 1, name: 'Cliente Demo', email: 'cliente@demo.com', role: 'client' },
            barber: { id: 101, name: 'João Silva', email: 'joao@barberpro.com', role: 'barber', specialty: 'Cortes Clássicos' },
      admin: { id: 3, name: 'Admin Demo', email: 'admin@demo.com', role: 'admin' }
    }
    onLogin(demoUsers[role])
    navigate(`/${role}/dashboard`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <Scissors className="w-10 h-10 text-amber-500" />
            <span className="text-3xl font-bold text-white">BarberPro</span>
          </Link>
          <h1 className="text-2xl font-bold text-white mb-2">Bem-vindo de volta</h1>
          <p className="text-zinc-400">Entre na sua conta para continuar</p>
        </div>

        {/* Login Form */}
        <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-zinc-900/50 border-zinc-700 text-white placeholder:text-zinc-500"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-zinc-900/50 border-zinc-700 text-white placeholder:text-zinc-500"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white">
              Entrar
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-zinc-400">
              Não tem uma conta?{' '}
              <Link to="/register" className="text-amber-500 hover:text-amber-400">
                Cadastrar
              </Link>
            </p>
          </div>

          {/* Demo Logins */}
          <div className="mt-8 pt-6 border-t border-zinc-700">
            <p className="text-sm text-zinc-400 text-center mb-4">Login rápido para demonstração:</p>
            <div className="grid grid-cols-3 gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => quickLogin('client')}
                className="border-zinc-600 text-zinc-300 hover:bg-zinc-700"
              >
                Cliente
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => quickLogin('barber')}
                className="border-zinc-600 text-zinc-300 hover:bg-zinc-700"
              >
                Barbeiro
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => quickLogin('admin')}
                className="border-zinc-600 text-zinc-300 hover:bg-zinc-700"
              >
                Admin
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

