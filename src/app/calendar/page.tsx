'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar as CalendarIcon, Menu, Home, TrendingUp, Settings, ChevronLeft, ChevronRight } from 'lucide-react'

export default function CalendarPage() {
  const [showMenu, setShowMenu] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date())

  // Mock data for meals on specific dates
  const mealsData = {
    '2024-11-15': ['Café da Manhã', 'Almoço'],
    '2024-11-16': ['Café da Manhã', 'Almoço', 'Jantar'],
    '2024-11-18': ['Café da Manhã', 'Lanche', 'Jantar'],
  }

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay()

  const days = []
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const formatDate = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  const hasMeals = (day: number) => {
    const dateKey = formatDate(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    return mealsData[dateKey] ? mealsData[dateKey].length : 0
  }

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
          {/* Calendar Header */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <h2 className="text-xl font-semibold">
                  {currentMonth.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                </h2>
                <Button
                  variant="ghost"
                  onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Calendar Grid */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-7 gap-2">
                {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
                  <div key={day} className="text-center font-semibold text-gray-600 py-2">
                    {day}
                  </div>
                ))}
                {days.map((day, index) => (
                  <div
                    key={index}
                    className={`min-h-[60px] border rounded-lg p-2 ${
                      day ? 'hover:bg-gray-100 cursor-pointer' : ''
                    }`}
                  >
                    {day && (
                      <>
                        <div className="text-sm font-semibold">{day}</div>
                        {hasMeals(day) > 0 && (
                          <div className="mt-1">
                            <Badge variant="secondary" className="text-xs">
                              {hasMeals(day)} refeições
                            </Badge>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}