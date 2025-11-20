'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Calendar, Target, User, Menu, Home, Calendar as CalendarIcon, Settings } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function ProgressPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('90d')
  const [showMenu, setShowMenu] = useState(false)

  // Mock data for progress chart
  const progressData = [
    { date: '01.01.24', weight: 75 },
    { date: '08.01.24', weight: 74.5 },
    { date: '15.01.24', weight: 74 },
    { date: '22.01.24', weight: 73.5 },
    { date: '29.01.24', weight: 73 },
    { date: '05.02.24', weight: 72.5 },
    { date: '12.02.24', weight: 72 },
  ]

  const streakDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
  const currentStreak = 5

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Menu */}
      {showMenu && (
        <div className="fixed inset-0 z-50 lg:relative lg:inset-auto">
          <div className="fixed inset-0 bg-black bg-opacity-50 lg:hidden" onClick={() => setShowMenu(false)}></div>
          <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg lg:relative lg:translate-x-0 transform transition-transform duration-300 ease-in-out">
            <div className="p-4 border-b">
              <h2 className="text-xl font-bold">NUTRICAM</h2>
            </div>
            <nav className="p-4 space-y-2">
              <Button variant="ghost" className="w-full justify-start" onClick={() => { window.location.href = '/dashboard'; setShowMenu(false) }}>
                <Home className="mr-2 h-4 w-4" />
                Home
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => { window.location.href = '/progress'; setShowMenu(false) }}>
                <TrendingUp className="mr-2 h-4 w-4" />
                Progresso
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => { window.location.href = '/calendar'; setShowMenu(false) }}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                Calendário
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => { /* Perfil */ setShowMenu(false) }}>
                <Settings className="mr-2 h-4 w-4" />
                Perfil
              </Button>
              <Button variant="ghost" className="w-full justify-start text-red-600" onClick={async () => { await supabase.auth.signOut(); window.location.href = '/login' }}>
                Sair
              </Button>
            </nav>
          </div>
        </div>
      )}

      <div className="flex-1">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <Button variant="ghost" size="sm" onClick={() => setShowMenu(!showMenu)}>
                <Menu className="h-5 w-5" />
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">NUTRICAM</h1>
              <div className="w-9"></div> {/* Spacer */}
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Weight Section */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Peso Atual</p>
                  <p className="text-3xl font-bold">72 kg</p>
                  <p className="text-sm text-gray-600">Meta: 70 kg</p>
                </div>
                <Button>
                  Registrar Peso
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Streak Counter */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Dias de Sequência</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                  {streakDays.map((day, index) => (
                    <div
                      key={index}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                        index < currentStreak ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {day}
                    </div>
                  ))}
                </div>
                <Badge variant="secondary">{currentStreak} dias</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Time Filters */}
          <div className="flex space-x-2 mb-8">
            <Button
              variant={selectedPeriod === '90d' ? 'default' : 'outline'}
              onClick={() => setSelectedPeriod('90d')}
            >
              90 dias
            </Button>
            <Button
              variant={selectedPeriod === '6m' ? 'default' : 'outline'}
              onClick={() => setSelectedPeriod('6m')}
            >
              6 meses
            </Button>
            <Button
              variant={selectedPeriod === '1y' ? 'default' : 'outline'}
              onClick={() => setSelectedPeriod('1y')}
            >
              1 ano
            </Button>
          </div>

          {/* Progress Chart */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Progresso de Peso</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Motivational Message */}
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-green-600 mb-2">🎉 Parabéns!</h3>
                <p className="text-gray-700">
                  Você perdeu 3kg nas últimas semanas. Continue assim e você alcançará sua meta em breve!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}