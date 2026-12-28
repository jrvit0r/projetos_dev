import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { formatBRL } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Scissors, ArrowLeft, QrCode, Upload, Check } from 'lucide-react'

export default function PaymentPage({ user }) {
  const { bookingId } = useParams()
  const navigate = useNavigate()
  const [booking, setBooking] = useState(null)
  const [pixQRCode, setPixQRCode] = useState('')
  const [pixPayload, setPixPayload] = useState('')
  const [proofFile, setProofFile] = useState(null)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    // Carregar informações do agendamento
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    const foundBooking = allBookings.find(b => b.id === parseInt(bookingId))
    
    if (foundBooking) {
      setBooking(foundBooking)
      generatePixQRCode(foundBooking)
    }
  }, [bookingId])

  const generatePixQRCode = (booking) => {
    // Simulação de geração de PIX (em produção, fazer chamada à API)
    const amount = booking.finalPrice || booking.totalPrice
    const txid = `BARBER${booking.id}${Date.now()}`
    
    // Payload PIX simplificado (em produção, usar biblioteca específica)
    const payload = `00020126360014br.gov.bcb.pix0114+5511999999999520400005303986540${amount.toFixed(2)}5802BR5913BarberPro6009SAO PAULO62070503***6304${txid}`
    
    setPixPayload(payload)
    
    // Gerar QR Code (usando data URI simulado - em produção, usar biblioteca qrcode)
    // Aqui vamos simular com um placeholder
    setPixQRCode(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(payload)}`)
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProofFile(e.target.files[0])
    }
  }

  const handleUploadProof = () => {
    if (!proofFile) {
      alert('Por favor, selecione um comprovante')
      return
    }

    setUploading(true)

    // Simulação de upload (em produção, fazer upload para servidor)
    setTimeout(() => {
      const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
      const updatedBookings = allBookings.map(b => {
        if (b.id === parseInt(bookingId)) {
          return {
            ...b,
            status: 'paid',
            proofFile: proofFile.name,
            paidAt: new Date().toISOString()
          }
        }
        return b
      })
      
      localStorage.setItem('bookings', JSON.stringify(updatedBookings))
      setUploading(false)
      
      alert('Comprovante enviado com sucesso! Pagamento confirmado.')
      navigate('/client/dashboard')
    }, 1500)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pixPayload)
    alert('Código PIX copiado para a área de transferência!')
  }

  if (!booking) {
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

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Pagamento via PIX</h1>
          <p className="text-zinc-400">Escaneie o QR Code ou copie o código PIX para pagar</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* QR Code PIX */}
          <Card className="bg-zinc-800/50 border-zinc-700/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <QrCode className="w-5 h-5 text-amber-500" />
                QR Code PIX
              </CardTitle>
              <CardDescription className="text-zinc-400">
                Escaneie com o app do seu banco
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white p-4 rounded-lg flex items-center justify-center">
                <img 
                  src={pixQRCode} 
                  alt="QR Code PIX" 
                  className="w-64 h-64"
                />
              </div>
              
              <div>
                <Label className="text-white mb-2 block">Código PIX (Copia e Cola)</Label>
                <div className="flex gap-2">
                  <Input
                    value={pixPayload}
                    readOnly
                    className="bg-zinc-900/50 border-zinc-700 text-white font-mono text-xs"
                  />
                  <Button
                    onClick={copyToClipboard}
                    variant="outline"
                    className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white"
                  >
                    Copiar
                  </Button>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-700">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Valor a Pagar</span>
                  <span className="text-3xl font-bold text-amber-500">
                    {formatBRL((booking.finalPrice || booking.totalPrice))}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upload de Comprovante */}
          <Card className="bg-zinc-800/50 border-zinc-700/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Upload className="w-5 h-5 text-amber-500" />
                Enviar Comprovante
              </CardTitle>
              <CardDescription className="text-zinc-400">
                Após realizar o pagamento, envie o comprovante
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-white mb-2 block">Detalhes do Agendamento</Label>
                  <div className="bg-zinc-900/50 rounded-lg p-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Barbeiro</span>
                      <span className="text-white">{booking.barberName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Data</span>
                      <span className="text-white">
                        {new Date(booking.date).toLocaleDateString('pt-PT')} às {booking.time}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Serviços</span>
                      <span className="text-white">{booking.services.join(', ')}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="proof" className="text-white mb-2 block">
                    Comprovante de Pagamento
                  </Label>
                  <Input
                    id="proof"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="bg-zinc-900/50 border-zinc-700 text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-500 file:text-white hover:file:bg-amber-600"
                  />
                  {proofFile && (
                    <p className="text-sm text-zinc-400 mt-2">
                      Arquivo selecionado: {proofFile.name}
                    </p>
                  )}
                </div>
              </div>

              <Button
                onClick={handleUploadProof}
                disabled={!proofFile || uploading}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white"
              >
                {uploading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Enviando...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Confirmar Pagamento
                  </>
                )}
              </Button>

              <div className="bg-blue-500/10 border border-blue-500/50 rounded-lg p-4">
                <p className="text-sm text-blue-400">
                  <strong>Nota:</strong> Após o envio do comprovante, seu pagamento será verificado e confirmado em breve.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

