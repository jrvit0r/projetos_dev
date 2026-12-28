import { useState, useEffect } from 'react'
import { startOfDay } from 'date-fns'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { formatBRL } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar } from '@/components/ui/calendar'
import { Checkbox } from '@/components/ui/checkbox'
import { Scissors, ArrowLeft, Clock } from 'lucide-react'

const SERVICES = [
  { id: 1, name: 'Cabelo Completo', duration: 45, price: 25 },
  { id: 2, name: 'Pezinho', duration: 15, price: 8 },
  { id: 3, name: 'Barba', duration: 30, price: 15 },
  { id: 4, name: 'Bigode', duration: 15, price: 8 },
  { id: 5, name: 'Cavanhaque', duration: 20, price: 12 },
  { id: 6, name: 'Sobrancelha', duration: 10, price: 6 }
]

const AVAILABLE_TIMES = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
]

export default function BookingPage({ user }) {
  const { barberId } = useParams()
  const navigate = useNavigate()
  const [barber, setBarber] = useState(null)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedServices, setSelectedServices] = useState([])
  const [bookedSlots, setBookedSlots] = useState([])

  useEffect(() => {
    // Carregar informações do barbeiro
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const foundBarber = users.find(u => u.id === parseInt(barberId))
    
    if (!foundBarber) {
      // Barbeiro demo
      const demoBarbeiros = [
        { id: 101, name: 'João Silva', specialty: 'Cortes Clássicos' },
        { id: 102, name: 'Pedro Santos', specialty: 'Barbas e Degradês' },
        { id: 103, name: 'Carlos Mendes', specialty: 'Cortes Modernos' }
      ]
      const demoBarber = demoBarbeiros.find(b => b.id === parseInt(barberId))
      setBarber(demoBarber || demoBarbeiros[0])
    } else {
      setBarber(foundBarber)
    }

    // Carregar slots já agendados
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    setBookedSlots(allBookings.filter(b => b.barberId === parseInt(barberId)))
  }, [barberId])

  const toggleService = (serviceId) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    )
  }

  const calculateTotal = () => {
    return selectedServices.reduce((total, serviceId) => {
      const service = SERVICES.find(s => s.id === serviceId)
      return total + (service?.price || 0)
    }, 0)
  }

  const isTimeBooked = (time) => {
    const dateStr = selectedDate.toISOString().split('T')[0]
    return bookedSlots.some(slot => 
      slot.date === dateStr && slot.time === time && slot.status !== 'cancelled'
    )
  }

  const handleBooking = () => {
    if (!selectedTime || selectedServices.length === 0) {
      alert('Por favor, selecione um horário e pelo menos um serviço')
      return
    }

    const booking = {
      id: Date.now(),
      clientId: user.id,
      clientName: user.name,
      barberId: parseInt(barberId),
      barberName: barber.name,
      date: selectedDate.toISOString().split('T')[0],
      time: selectedTime,
      services: selectedServices.map(id => SERVICES.find(s => s.id === id).name),
      totalPrice: calculateTotal(),
      status: 'scheduled',
      createdAt: new Date().toISOString()
    }

    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    allBookings.push(booking)
    localStorage.setItem('bookings', JSON.stringify(allBookings))

    alert('Agendamento realizado com sucesso! Você receberá um lembrete 24h antes.')
    navigate('/client/dashboard')
  }

  const maxDate = new Date()
  maxDate.setDate(maxDate.getDate() + 30)

  if (!barber) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      {/* Header */}
      <header className="border-b border-zinc-700/50 bg-zinc-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/client/dashboard">
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Scissors className="w-8 h-8 text-amber-500" />
            <span className="text-2xl font-bold text-white">BarberPro</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Agendar com {barber.name}</h1>
          <p className="text-zinc-400">{barber.specialty || 'Barbeiro Profissional'}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendário e Horários */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calendário */}
            <Card className="bg-zinc-800/50 border-zinc-700/50">
              <CardHeader>
                <CardTitle className="text-white">Selecione a Data</CardTitle>
                <CardDescription className="text-zinc-400">
                  Escolha uma data nos próximos 30 dias
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < startOfDay(new Date()) || date > maxDate}
                  className="rounded-md border border-zinc-700"
                />
              </CardContent>
            </Card>

            {/* Horários */}
            <Card className="bg-zinc-800/50 border-zinc-700/50">
              <CardHeader>
                <CardTitle className="text-white">Selecione o Horário</CardTitle>
                <CardDescription className="text-zinc-400">
                  {selectedDate.toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-3">
                  {AVAILABLE_TIMES.map(time => {
                    const booked = isTimeBooked(time)
                    return (
                      <Button
                        key={time}
                        variant={selectedTime === time ? 'default' : 'outline'}
                        className={`${
                          selectedTime === time
                            ? 'bg-amber-500 hover:bg-amber-600 text-white'
                            : booked
                            ? 'border-zinc-700 text-zinc-600 cursor-not-allowed'
                            : 'border-zinc-600 text-white hover:border-amber-500'
                        }`}
                        onClick={() => !booked && setSelectedTime(time)}
                        disabled={booked}
                      >
                        <Clock className="w-4 h-4 mr-1" />
                        {time}
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Serviços */}
            <Card className="bg-zinc-800/50 border-zinc-700/50">
              <CardHeader>
                <CardTitle className="text-white">Selecione os Serviços</CardTitle>
                <CardDescription className="text-zinc-400">
                  Escolha um ou mais serviços
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {SERVICES.map(service => (
                    <div
                      key={service.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-zinc-700 hover:border-amber-500/50 transition-colors cursor-pointer"
                      onClick={() => toggleService(service.id)}
                    >
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={selectedServices.includes(service.id)}
                          onCheckedChange={() => toggleService(service.id)}
                        />
                        <div>
                          <p className="text-white font-medium">{service.name}</p>
                          <p className="text-sm text-zinc-400">{service.duration} minutos</p>
                        </div>
                      </div>
                      <p className="text-amber-500 font-bold">{formatBRL(service.price)}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Resumo */}
          <div className="lg:col-span-1">
            <Card className="bg-zinc-800/50 border-zinc-700/50 sticky top-24">
              <CardHeader>
                <CardTitle className="text-white">Resumo do Agendamento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-zinc-400 mb-1">Barbeiro</p>
                  <p className="text-white font-medium">{barber.name}</p>
                </div>
                <div>
                  <p className="text-sm text-zinc-400 mb-1">Data</p>
                  <p className="text-white font-medium">
                    {selectedDate.toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
                {selectedTime && (
                  <div>
                    <p className="text-sm text-zinc-400 mb-1">Horário</p>
                    <p className="text-white font-medium">{selectedTime}</p>
                  </div>
                )}
                {selectedServices.length > 0 && (
                  <div>
                    <p className="text-sm text-zinc-400 mb-1">Serviços</p>
                    <ul className="space-y-1">
                      {selectedServices.map(id => {
                        const service = SERVICES.find(s => s.id === id)
                        return (
                          <li key={id} className="text-white text-sm flex justify-between">
                            <span>{service.name}</span>
                            <span className="text-amber-500">{formatBRL(service.price)}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
                <div className="pt-4 border-t border-zinc-700">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-lg font-bold text-white">Total</p>
                    <p className="text-2xl font-bold text-amber-500">{formatBRL(calculateTotal())}</p>
                  </div>
                  <Button
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white"
                    onClick={handleBooking}
                    disabled={!selectedTime || selectedServices.length === 0}
                  >
                    Confirmar Agendamento
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

