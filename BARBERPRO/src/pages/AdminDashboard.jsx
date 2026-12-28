import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { formatBRL } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Scissors, LogOut, TrendingUp, Users, Calendar, Package, Plus, Edit, Trash2, DollarSign } from 'lucide-react'

export default function AdminDashboard({ user, onLogout }) {
  const [bookings, setBookings] = useState([])
  const [inventory, setInventory] = useState([])
  const [transactions, setTransactions] = useState([])
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalBookings: 0,
    totalBarbers: 0,
    totalClients: 0
  })
  const [newItem, setNewItem] = useState({ name: '', sku: '', qty: 0, costPrice: 0, salePrice: 0, minStock: 5 })
  const [editingItem, setEditingItem] = useState(null)
  const [newTransaction, setNewTransaction] = useState({ type: 'expense', amount: 0, category: '', notes: '', date: new Date().toISOString().split('T')[0] })
  const [showItemDialog, setShowItemDialog] = useState(false)
  const [showTransactionDialog, setShowTransactionDialog] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    // Carregar agendamentos
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    setBookings(allBookings)

    // Carregar inventário
    const inventoryData = JSON.parse(localStorage.getItem('inventory') || '[]')
    setInventory(inventoryData)

    // Carregar transações
    const transactionsData = JSON.parse(localStorage.getItem('transactions') || '[]')
    
    // Adicionar transações de vendas dos bookings pagos
    const salesTransactions = allBookings
      .filter(b => b.status === 'paid')
      .map(b => ({
        id: `sale-${b.id}`,
        type: 'sale',
        amount: b.finalPrice || b.totalPrice,
        category: 'Serviços',
        notes: `Agendamento #${b.id} - ${b.clientName}`,
        date: b.paidAt || b.date,
        relatedBookingId: b.id
      }))

    const allTransactions = [...transactionsData, ...salesTransactions]
    setTransactions(allTransactions)

    // Calcular estatísticas
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const totalRevenue = allBookings
      .filter(b => b.status === 'paid')
      .reduce((sum, b) => sum + (b.finalPrice || b.totalPrice), 0)

    setStats({
      totalRevenue,
      totalBookings: allBookings.length,
      totalBarbers: users.filter(u => u.role === 'barber').length,
      totalClients: users.filter(u => u.role === 'client').length
    })
  }

  const handleAddItem = () => {
    if (!newItem.name || !newItem.sku) {
      alert('Por favor, preencha todos os campos obrigatórios')
      return
    }

    const item = {
      id: Date.now(),
      ...newItem,
      qty: parseInt(newItem.qty),
      costPrice: parseFloat(newItem.costPrice),
      salePrice: parseFloat(newItem.salePrice),
      minStock: parseInt(newItem.minStock),
      createdAt: new Date().toISOString()
    }

    const updatedInventory = [...inventory, item]
    localStorage.setItem('inventory', JSON.stringify(updatedInventory))
    setInventory(updatedInventory)
    setNewItem({ name: '', sku: '', qty: 0, costPrice: 0, salePrice: 0, minStock: 5 })
    setShowItemDialog(false)
  }

  const handleDeleteItem = (id) => {
    if (confirm('Tem certeza que deseja excluir este item?')) {
      const updatedInventory = inventory.filter(item => item.id !== id)
      localStorage.setItem('inventory', JSON.stringify(updatedInventory))
      setInventory(updatedInventory)
    }
  }

  const handleAddTransaction = () => {
    if (!newTransaction.amount || !newTransaction.category) {
      alert('Por favor, preencha todos os campos obrigatórios')
      return
    }

    const transaction = {
      id: Date.now(),
      ...newTransaction,
      amount: parseFloat(newTransaction.amount),
      createdAt: new Date().toISOString()
    }

    const allTransactions = JSON.parse(localStorage.getItem('transactions') || '[]')
    allTransactions.push(transaction)
    localStorage.setItem('transactions', JSON.stringify(allTransactions))
    
    setNewTransaction({ type: 'expense', amount: 0, category: '', notes: '', date: new Date().toISOString().split('T')[0] })
    setShowTransactionDialog(false)
    loadData()
  }

  const calculateDRE = () => {
    const sales = transactions.filter(t => t.type === 'sale').reduce((sum, t) => sum + t.amount, 0)
    const expenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
    const costOfGoods = transactions.filter(t => t.type === 'cost').reduce((sum, t) => sum + t.amount, 0)
    
    return {
      revenue: sales,
      costOfGoods,
      grossProfit: sales - costOfGoods,
      expenses,
      netProfit: sales - costOfGoods - expenses
    }
  }

  const dre = calculateDRE()

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      {/* Header */}
      <header className="border-b border-zinc-700/50 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <Scissors className="w-8 h-8 text-amber-500" />
            <span className="text-2xl font-bold text-white">BarberPro</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-white font-medium">{user.name}</p>
              <p className="text-sm text-zinc-400">Administrador</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onLogout} className="text-zinc-400 hover:text-white">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard Administrativo</h1>
            <p className="text-zinc-400">Visão geral do negócio e gestão completa</p>
          </div>
          <Link to="/admin/manage-barbers">
            <Button className="bg-amber-500 hover:bg-amber-600 text-white">
              <Users className="w-4 h-4 mr-2" />
              Gerenciar Barbeiros
            </Button>
          </Link>
        </div>

        {/* Estatísticas Gerais */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-zinc-800/50 border-zinc-700/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400 mb-1">Receita Total</p>
                  <p className="text-2xl font-bold text-amber-500">{formatBRL(stats.totalRevenue)}</p>
                </div>
                <TrendingUp className="w-10 h-10 text-amber-500/50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800/50 border-zinc-700/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400 mb-1">Agendamentos</p>
                  <p className="text-2xl font-bold text-white">{stats.totalBookings}</p>
                </div>
                <Calendar className="w-10 h-10 text-blue-500/50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800/50 border-zinc-700/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400 mb-1">Barbeiros</p>
                  <p className="text-2xl font-bold text-white">{stats.totalBarbers}</p>
                </div>
                <Scissors className="w-10 h-10 text-green-500/50" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-800/50 border-zinc-700/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400 mb-1">Clientes</p>
                  <p className="text-2xl font-bold text-white">{stats.totalClients}</p>
                </div>
                <Users className="w-10 h-10 text-purple-500/50" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="dre" className="space-y-6">
          <TabsList className="bg-zinc-800/50 border border-zinc-700/50">
            <TabsTrigger value="dre" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
              DRE
            </TabsTrigger>
            <TabsTrigger value="bookings" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
              Agendamentos
            </TabsTrigger>
            <TabsTrigger value="inventory" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
              Estoque
            </TabsTrigger>
            <TabsTrigger value="transactions" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
              Transações
            </TabsTrigger>
          </TabsList>

          {/* DRE */}
          <TabsContent value="dre">
            <Card className="bg-zinc-800/50 border-zinc-700/50">
              <CardHeader>
                <CardTitle className="text-white">Demonstração do Resultado do Exercício (DRE)</CardTitle>
                <CardDescription className="text-zinc-400">Visão financeira completa do negócio</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-zinc-700">
                    <span className="text-zinc-300 font-medium">Receita Bruta (Vendas)</span>
                    <span className="text-xl font-bold text-green-500">+{formatBRL(dre.revenue)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-zinc-700">
                    <span className="text-zinc-300 font-medium">(-) Custo dos Produtos Vendidos</span>
                    <span className="text-xl font-bold text-red-500">-{formatBRL(dre.costOfGoods)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-zinc-700 bg-zinc-900/30 px-4 rounded">
                    <span className="text-white font-bold">Lucro Bruto</span>
                    <span className="text-2xl font-bold text-amber-500">{formatBRL(dre.grossProfit)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-zinc-700">
                    <span className="text-zinc-300 font-medium">(-) Despesas Operacionais</span>
                    <span className="text-xl font-bold text-red-500">-{formatBRL(dre.expenses)}</span>
                  </div>
                  <div className="flex justify-between items-center py-4 bg-amber-500/10 px-4 rounded-lg border border-amber-500/30">
                    <span className="text-white font-bold text-lg">Lucro Líquido</span>
                    <span className="text-3xl font-bold text-amber-500">{formatBRL(dre.netProfit)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Agendamentos */}
          <TabsContent value="bookings">
            <Card className="bg-zinc-800/50 border-zinc-700/50">
              <CardHeader>
                <CardTitle className="text-white">Todos os Agendamentos</CardTitle>
                <CardDescription className="text-zinc-400">Lista completa de agendamentos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {bookings.length === 0 ? (
                    <p className="text-zinc-400 text-center py-8">Nenhum agendamento encontrado</p>
                  ) : (
                    bookings.map(booking => (
                      <div key={booking.id} className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-white font-medium">{booking.clientName}</p>
                            <p className="text-sm text-zinc-400">Barbeiro: {booking.barberName}</p>
                            <p className="text-sm text-zinc-400">
                              {new Date(booking.date).toLocaleDateString('pt-PT')} às {booking.time}
                            </p>
                            <p className="text-sm text-zinc-400">{booking.services.join(', ')}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-amber-500">{formatBRL((booking.finalPrice || booking.totalPrice))}</p>
                            <span className={`text-xs px-2 py-1 rounded ${
                              booking.status === 'paid' ? 'bg-green-500/20 text-green-500' :
                              booking.status === 'scheduled' ? 'bg-blue-500/20 text-blue-500' :
                              booking.status === 'cancelled' ? 'bg-red-500/20 text-red-500' :
                              'bg-yellow-500/20 text-yellow-500'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Estoque */}
          <TabsContent value="inventory">
            <Card className="bg-zinc-800/50 border-zinc-700/50">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-white">Controle de Estoque</CardTitle>
                    <CardDescription className="text-zinc-400">Gestão de produtos e materiais</CardDescription>
                  </div>
                  <Dialog open={showItemDialog} onOpenChange={setShowItemDialog}>
                    <DialogTrigger asChild>
                      <Button className="bg-amber-500 hover:bg-amber-600 text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Adicionar Item
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-zinc-800 border-zinc-700">
                      <DialogHeader>
                        <DialogTitle className="text-white">Novo Item de Estoque</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-white">Nome</Label>
                            <Input
                              value={newItem.name}
                              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                              className="bg-zinc-900/50 border-zinc-700 text-white"
                            />
                          </div>
                          <div>
                            <Label className="text-white">SKU</Label>
                            <Input
                              value={newItem.sku}
                              onChange={(e) => setNewItem({ ...newItem, sku: e.target.value })}
                              className="bg-zinc-900/50 border-zinc-700 text-white"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <Label className="text-white">Quantidade</Label>
                            <Input
                              type="number"
                              value={newItem.qty}
                              onChange={(e) => setNewItem({ ...newItem, qty: e.target.value })}
                              className="bg-zinc-900/50 border-zinc-700 text-white"
                            />
                          </div>
                          <div>
                            <Label className="text-white">Custo (R$)</Label>
                            <Input
                              type="number"
                              step="0.01"
                              value={newItem.costPrice}
                              onChange={(e) => setNewItem({ ...newItem, costPrice: e.target.value })}
                              className="bg-zinc-900/50 border-zinc-700 text-white"
                            />
                          </div>
                          <div>
                            <Label className="text-white">Venda (R$)</Label>
                            <Input
                              type="number"
                              step="0.01"
                              value={newItem.salePrice}
                              onChange={(e) => setNewItem({ ...newItem, salePrice: e.target.value })}
                              className="bg-zinc-900/50 border-zinc-700 text-white"
                            />
                          </div>
                        </div>
                        <div>
                          <Label className="text-white">Estoque Mínimo</Label>
                          <Input
                            type="number"
                            value={newItem.minStock}
                            onChange={(e) => setNewItem({ ...newItem, minStock: e.target.value })}
                            className="bg-zinc-900/50 border-zinc-700 text-white"
                          />
                        </div>
                        <Button onClick={handleAddItem} className="w-full bg-amber-500 hover:bg-amber-600">
                          Adicionar
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {inventory.length === 0 ? (
                    <p className="text-zinc-400 text-center py-8">Nenhum item no estoque</p>
                  ) : (
                    inventory.map(item => (
                      <div key={item.id} className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <p className="text-white font-medium">{item.name}</p>
                            <p className="text-sm text-zinc-400">SKU: {item.sku}</p>
                            <div className="flex gap-4 mt-2">
                              <span className="text-sm text-zinc-400">Qtd: <span className={item.qty <= item.minStock ? 'text-red-500 font-bold' : 'text-white'}>{item.qty}</span></span>
                              <span className="text-sm text-zinc-400">Custo: {formatBRL(item.costPrice)}</span>
                              <span className="text-sm text-zinc-400">Venda: {formatBRL(item.salePrice)}</span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteItem(item.id)}
                            className="text-red-500 hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transações */}
          <TabsContent value="transactions">
            <Card className="bg-zinc-800/50 border-zinc-700/50">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-white">Transações Financeiras</CardTitle>
                    <CardDescription className="text-zinc-400">Registro de receitas e despesas</CardDescription>
                  </div>
                  <Dialog open={showTransactionDialog} onOpenChange={setShowTransactionDialog}>
                    <DialogTrigger asChild>
                      <Button className="bg-amber-500 hover:bg-amber-600 text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Nova Transação
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-zinc-800 border-zinc-700">
                      <DialogHeader>
                        <DialogTitle className="text-white">Nova Transação</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-white">Tipo</Label>
                          <Select value={newTransaction.type} onValueChange={(value) => setNewTransaction({ ...newTransaction, type: value })}>
                            <SelectTrigger className="bg-zinc-900/50 border-zinc-700 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="expense">Despesa</SelectItem>
                              <SelectItem value="cost">Custo de Produto</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-white">Valor (R$)</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={newTransaction.amount}
                            onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })}
                            className="bg-zinc-900/50 border-zinc-700 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-white">Categoria</Label>
                          <Input
                            value={newTransaction.category}
                            onChange={(e) => setNewTransaction({ ...newTransaction, category: e.target.value })}
                            className="bg-zinc-900/50 border-zinc-700 text-white"
                            placeholder="Ex: Aluguel, Salários, Produtos"
                          />
                        </div>
                        <div>
                          <Label className="text-white">Data</Label>
                          <Input
                            type="date"
                            value={newTransaction.date}
                            onChange={(e) => setNewTransaction({ ...newTransaction, date: e.target.value })}
                            className="bg-zinc-900/50 border-zinc-700 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-white">Notas</Label>
                          <Input
                            value={newTransaction.notes}
                            onChange={(e) => setNewTransaction({ ...newTransaction, notes: e.target.value })}
                            className="bg-zinc-900/50 border-zinc-700 text-white"
                          />
                        </div>
                        <Button onClick={handleAddTransaction} className="w-full bg-amber-500 hover:bg-amber-600">
                          Adicionar
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transactions.length === 0 ? (
                    <p className="text-zinc-400 text-center py-8">Nenhuma transação encontrada</p>
                  ) : (
                    transactions.map(transaction => (
                      <div key={transaction.id} className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-white font-medium">{transaction.category}</p>
                            <p className="text-sm text-zinc-400">{transaction.notes}</p>
                            <p className="text-xs text-zinc-500">{new Date(transaction.date).toLocaleDateString('pt-PT')}</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-lg font-bold ${
                              transaction.type === 'sale' ? 'text-green-500' : 'text-red-500'
                            }`}>
                              {transaction.type === 'sale' ? '+' : '-'}{formatBRL(transaction.amount)}
                            </p>
                            <span className="text-xs text-zinc-400">{transaction.type}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

