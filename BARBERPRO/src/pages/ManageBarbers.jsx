import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Scissors, ArrowLeft, User, Mail, Lock, Phone, Trash2, Edit } from 'lucide-react'

export default function ManageBarbers({ user }) {
  const [barbers, setBarbers] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    specialty: ''
  })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/login')
      return
    }
    loadBarbers()
  }, [user, navigate])

  const loadBarbers = () => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const barbersList = users.filter(u => u.role === 'barber')
    setBarbers(barbersList)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (formData.password.length < 8) {
      setError('A senha deve ter pelo menos 8 caracteres')
      return
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]')
    
    if (users.find(u => u.email === formData.email)) {
      setError('Este email já está registado')
      return
    }

    const newBarber = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      role: 'barber',
      specialty: formData.specialty
    }

    users.push(newBarber)
    localStorage.setItem('users', JSON.stringify(users))

    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      specialty: ''
    })
    setShowAddForm(false)
    loadBarbers()
  }

  const handleDelete = (barberId) => {
    if (!confirm('Tem certeza que deseja remover este barbeiro?')) {
      return
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const updatedUsers = users.filter(u => u.id !== barberId)
    localStorage.setItem('users', JSON.stringify(updatedUsers))
    loadBarbers()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      {/* Header */}
      <header className="bg-zinc-900/50 border-b border-zinc-800 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/admin/dashboard" className="flex items-center gap-2">
            <Scissors className="w-8 h-8 text-amber-500" />
            <span className="text-2xl font-bold text-white">BarberPro</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-white font-medium">{user?.name}</p>
              <p className="text-zinc-400 text-sm">Administrador</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 mb-4">
              <ArrowLeft className="w-5 h-5" />
              Voltar ao Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-white">Gestão de Barbeiros</h1>
            <p className="text-zinc-400 mt-2">Adicione e gerencie os barbeiros da sua barbearia</p>
          </div>
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-amber-500 hover:bg-amber-600 text-white"
          >
            {showAddForm ? 'Cancelar' : 'Adicionar Barbeiro'}
          </Button>
        </div>

        {/* Add Barber Form */}
        {showAddForm && (
          <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-6 mb-6">
            <h2 className="text-xl font-bold text-white mb-4">Novo Barbeiro</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white">Nome Completo</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Nome do barbeiro"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="pl-10 bg-zinc-900/50 border-zinc-700 text-white placeholder:text-zinc-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@exemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="pl-10 bg-zinc-900/50 border-zinc-700 text-white placeholder:text-zinc-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white">Telefone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+351 912 345 678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="pl-10 bg-zinc-900/50 border-zinc-700 text-white placeholder:text-zinc-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialty" className="text-white">Especialidade</Label>
                  <div className="relative">
                    <Scissors className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <Input
                      id="specialty"
                      type="text"
                      placeholder="Ex: Cortes Clássicos"
                      value={formData.specialty}
                      onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                      className="pl-10 bg-zinc-900/50 border-zinc-700 text-white placeholder:text-zinc-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="password" className="text-white">Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-zinc-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Mínimo 8 caracteres"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="pl-10 bg-zinc-900/50 border-zinc-700 text-white placeholder:text-zinc-500"
                      required
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white">
                Adicionar Barbeiro
              </Button>
            </form>
          </div>
        )}

        {/* Barbers List */}
        <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Barbeiros Cadastrados</h2>
          {barbers.length === 0 ? (
            <div className="text-center py-12">
              <Scissors className="w-16 h-16 text-zinc-600 mx-auto mb-4" />
              <p className="text-zinc-400">Nenhum barbeiro cadastrado ainda</p>
            </div>
          ) : (
            <div className="space-y-4">
              {barbers.map((barber) => (
                <div
                  key={barber.id}
                  className="bg-zinc-900/50 border border-zinc-700 rounded-lg p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{barber.name}</h3>
                      <p className="text-zinc-400 text-sm">{barber.specialty}</p>
                      <div className="flex gap-4 mt-1">
                        <p className="text-zinc-500 text-sm flex items-center gap-1">
                          <Mail className="w-4 h-4" />
                          {barber.email}
                        </p>
                        <p className="text-zinc-500 text-sm flex items-center gap-1">
                          <Phone className="w-4 h-4" />
                          {barber.phone}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleDelete(barber.id)}
                    variant="outline"
                    size="sm"
                    className="border-red-500/50 text-red-500 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

