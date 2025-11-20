'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Camera, Barcode, Search, Droplets, Activity, Target, User, Menu, Home, Calendar, TrendingUp, Settings, Save, Plus, X } from 'lucide-react'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [showMenu, setShowMenu] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [mealData, setMealData] = useState({
    quantity: '',
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    ingredients: [] as string[]
  })
  const [newIngredient, setNewIngredient] = useState('')
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const [showSearch, setShowSearch] = useState(false)
  const [showScan, setShowScan] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scanResult, setScanResult] = useState('')

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)

      // Carregar perfil do localStorage (temporário)
      const savedProfile = localStorage.getItem('userProfile')
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile))
      }
    }
    getUser()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  const handleImageCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCapturedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleProfileImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string)
        // Salvar no localStorage ou Supabase
        localStorage.setItem('profileImage', e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddIngredient = () => {
    if (newIngredient.trim()) {
      setMealData(prev => ({
        ...prev,
        ingredients: [...prev.ingredients, newIngredient.trim()]
      }))
      setNewIngredient('')
    }
  }

  const handleRemoveIngredient = (index: number) => {
    setMealData(prev => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index)
    }))
  }

  const handleSaveMeal = () => {
    // Simular análise IA para nome do prato
    if (!mealData.name) {
      setMealData(prev => ({ ...prev, name: 'Refeição analisada pela IA' }))
    }
    // Simular cálculos nutricionais
    if (!mealData.calories) {
      setMealData(prev => ({ ...prev, calories: '450', protein: '25', carbs: '40', fat: '20' }))
    }
    // Salvar no localStorage
    const savedMeals = JSON.parse(localStorage.getItem('meals') || '[]')
    savedMeals.push({ ...mealData, image: capturedImage, timestamp: new Date().toISOString() })
    localStorage.setItem('meals', JSON.stringify(savedMeals))
    setShowCamera(false)
    setCapturedImage(null)
    setMealData({
      quantity: '',
      name: '',
      calories: '',
      protein: '',
      carbs: '',
      fat: '',
      ingredients: []
    })
  }

  const handleSearchFood = () => {
    setShowSearch(true)
  }

  const handleScanBarcode = () => {
    setShowScan(true)
  }

  const handleSearchSubmit = () => {
    // Simular busca
    alert(`Buscando por: ${searchQuery}`)
    setShowSearch(false)
    setSearchQuery('')
  }

  const handleScanSubmit = () => {
    // Simular escaneamento
    alert(`Escaneando código: ${scanResult}`)
    setShowScan(false)
    setScanResult('')
  }

  if (!user) {
    return null // Removido carregando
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
                <Calendar className="mr-2 h-4 w-4" />
                Calendário
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => { /* Perfil */ setShowMenu(false) }}>
                <Settings className="mr-2 h-4 w-4" />
                Perfil
              </Button>
              <Button variant="ghost" className="w-full justify-start text-red-600" onClick={handleLogout}>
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
          {/* Perfil Resumo */}
          {profile && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="mr-2" />
                  Seu Perfil
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                    {profileImage ? (
                      <img src={profileImage} alt="Foto de perfil" className="w-full h-full object-cover" />
                    ) : (
                      <User className="h-8 w-8 text-gray-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{profile.name || user.email.split('@')[0]}</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProfileImageChange}
                      className="hidden"
                      id="profile-image-input"
                    />
                    <label htmlFor="profile-image-input">
                      <Button variant="outline" size="sm" asChild>
                        <span>Alterar Foto</span>
                      </Button>
                    </label>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Idade</p>
                    <p className="font-semibold">{profile.age} anos</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Objetivo</p>
                    <Badge variant="secondary">{profile.goal}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Peso</p>
                    <p className="font-semibold">{profile.weight} kg</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Atividade</p>
                    <Badge variant="outline">{profile.activity}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Ações Rápidas */}
          <div className="grid grid-cols-1 gap-6 mb-8">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Camera className="mx-auto h-12 w-12 text-blue-500" />
                <CardTitle>Tirar Foto</CardTitle>
                <CardDescription>
                  Use a câmera para analisar sua refeição
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" onClick={() => setShowCamera(true)}>
                  Abrir Câmera
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Barcode className="mx-auto h-12 w-12 text-green-500" />
                <CardTitle>Escanear Código</CardTitle>
                <CardDescription>
                  Escaneie o código de barras do produto
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" onClick={handleScanBarcode}>
                  Escanear
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Search className="mx-auto h-12 w-12 text-purple-500" />
                <CardTitle>Buscar Alimento</CardTitle>
                <CardDescription>
                  Procure por nome ou descreva o alimento
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" onClick={handleSearchFood}>
                  Buscar
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Camera Dialog */}
          <Dialog open={showCamera} onOpenChange={setShowCamera}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Tirar Foto da Refeição</DialogTitle>
                <DialogDescription>
                  Capture uma foto da sua refeição para análise nutricional
                </DialogDescription>
              </DialogHeader>
              {!capturedImage ? (
                <div className="space-y-4">
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleImageCapture}
                    className="hidden"
                    id="camera-input"
                  />
                  <label htmlFor="camera-input">
                    <Button className="w-full" asChild>
                      <span>
                        <Camera className="mr-2 h-4 w-4" />
                        Tirar Foto
                      </span>
                    </Button>
                  </label>
                </div>
              ) : (
                <div className="space-y-4">
                  <img src={capturedImage} alt="Refeição capturada" className="w-full rounded-lg" />
                  <div className="flex items-center justify-between">
                    <Button variant="outline" size="sm" onClick={handleSaveMeal}>
                      <Save className="mr-2 h-4 w-4" />
                      Salvar
                    </Button>
                    <span className="text-sm text-gray-500">{new Date().toLocaleTimeString()}</span>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantidade de Refeição</Label>
                    <Input
                      id="quantity"
                      placeholder="Ex: 1 porção"
                      value={mealData.quantity}
                      onChange={(e) => setMealData(prev => ({ ...prev, quantity: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome do Prato</Label>
                    <Input
                      id="name"
                      placeholder="Será preenchido automaticamente pela IA"
                      value={mealData.name}
                      onChange={(e) => setMealData(prev => ({ ...prev, name: e.target.value }))}
                      readOnly
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="calories">Calorias</Label>
                      <Input
                        id="calories"
                        placeholder="Será calculado automaticamente"
                        value={mealData.calories}
                        onChange={(e) => setMealData(prev => ({ ...prev, calories: e.target.value }))}
                        readOnly
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="protein">Proteína (g)</Label>
                      <Input
                        id="protein"
                        placeholder="Será calculado automaticamente"
                        value={mealData.protein}
                        onChange={(e) => setMealData(prev => ({ ...prev, protein: e.target.value }))}
                        readOnly
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="carbs">Carboidratos (g)</Label>
                      <Input
                        id="carbs"
                        placeholder="Será calculado automaticamente"
                        value={mealData.carbs}
                        onChange={(e) => setMealData(prev => ({ ...prev, carbs: e.target.value }))}
                        readOnly
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fat">Gordura (g)</Label>
                      <Input
                        id="fat"
                        placeholder="Será calculado automaticamente"
                        value={mealData.fat}
                        onChange={(e) => setMealData(prev => ({ ...prev, fat: e.target.value }))}
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Ingredientes</Label>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Adicionar ingrediente"
                        value={newIngredient}
                        onChange={(e) => setNewIngredient(e.target.value)}
                      />
                      <Button onClick={handleAddIngredient}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="space-y-1">
                      {mealData.ingredients.map((ingredient, index) => (
                        <div key={index} className="flex items-center justify-between bg-gray-100 p-2 rounded">
                          <span>{ingredient}</span>
                          <Button variant="ghost" size="sm" onClick={() => handleRemoveIngredient(index)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full" onClick={handleSaveMeal}>
                    Salvar Refeição
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Search Dialog */}
          <Dialog open={showSearch} onOpenChange={setShowSearch}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Buscar Alimento</DialogTitle>
                <DialogDescription>
                  Digite o nome do alimento ou descreva-o para encontrar informações nutricionais
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Ex: maçã, salada, pizza..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button className="w-full" onClick={handleSearchSubmit}>
                  Buscar
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Scan Dialog */}
          <Dialog open={showScan} onOpenChange={setShowScan}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Escanear Código de Barras</DialogTitle>
                <DialogDescription>
                  Digite ou escaneie o código de barras do produto
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Digite o código de barras"
                  value={scanResult}
                  onChange={(e) => setScanResult(e.target.value)}
                />
                <Button className="w-full" onClick={handleScanSubmit}>
                  Escanear
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Métricas Diárias */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Calorias Hoje</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,250</div>
                <p className="text-xs text-muted-foreground">
                  Meta: 2,000 kcal
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Água</CardTitle>
                <Droplets className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.5L</div>
                <p className="text-xs text-muted-foreground">
                  Meta: 2.5L
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Proteína</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">85g</div>
                <p className="text-xs text-muted-foreground">
                  Meta: 120g
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Exercícios</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45 min</div>
                <p className="text-xs text-muted-foreground">
                  Meta: 60 min
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recomendações da IA */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Recomendações de Hoje</CardTitle>
              <CardDescription>
                Sugestões personalizadas baseadas no seu perfil e histórico
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900">🍎 Aumente a ingestão de frutas</h4>
                  <p className="text-blue-700 text-sm">
                    Você consumiu apenas 1 porção hoje. Tente adicionar uma maçã ou banana na próxima refeição.
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900">💪 Foco na proteína</h4>
                  <p className="text-green-700 text-sm">
                    Você está 35g abaixo da meta diária. Considere adicionar peito de frango ou tofu na janta.
                  </p>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg">
                  <h4 className="font-semibold text-orange-900">🏃‍♂️ Atividade física</h4>
                  <p className="text-orange-700 text-sm">
                    Que tal uma caminhada de 15 minutos? Isso ajudará a alcançar sua meta semanal.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}