'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Camera, Save, Plus, Clock } from 'lucide-react'

export default function CameraPage() {
  const [photo, setPhoto] = useState<string | null>(null)
  const [mealName, setMealName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [ingredients, setIngredients] = useState<string[]>([])
  const [newIngredient, setNewIngredient] = useState('')
  const [saved, setSaved] = useState(false)
  const [timestamp, setTimestamp] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleTakePhoto = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setPhoto(e.target?.result as string)
        setTimestamp(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSaveMeal = () => {
    // Here you would save to database
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const addIngredient = () => {
    if (newIngredient.trim()) {
      setIngredients([...ingredients, newIngredient.trim()])
      setNewIngredient('')
    }
  }

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Camera className="mr-2" />
              Análise de Refeição
            </CardTitle>
            <CardDescription>
              Tire uma foto da sua refeição para análise nutricional
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!photo ? (
              <div className="text-center">
                <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                  <Camera className="h-16 w-16 text-gray-400" />
                </div>
                <Button onClick={handleTakePhoto} className="w-full">
                  <Camera className="mr-2 h-4 w-4" />
                  Tirar Foto
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img src={photo} alt="Refeição" className="w-full h-64 object-cover rounded-lg" />
                  <div className="absolute top-2 right-2 flex items-center space-x-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                    <Clock className="h-3 w-3" />
                    <span>{timestamp}</span>
                  </div>
                  <Button
                    onClick={handleSaveMeal}
                    className="absolute bottom-2 right-2"
                    size="sm"
                    variant="secondary"
                  >
                    <Save className="h-4 w-4 mr-1" />
                    Salvar
                  </Button>
                </div>

                {saved && (
                  <div className="text-center text-green-600 font-semibold">
                    Refeição salva com sucesso!
                  </div>
                )}

                {/* Meal Details */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="mealName">Nome da Refeição</Label>
                    <Input
                      id="mealName"
                      value={mealName}
                      onChange={(e) => setMealName(e.target.value)}
                      placeholder="Ex: Salada Caesar com tomate cereja"
                    />
                  </div>

                  <div>
                    <Label htmlFor="quantity">Quantidade</Label>
                    <Input
                      id="quantity"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Ex: 1 porção, 200g"
                    />
                  </div>

                  {/* Nutritional Info */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Informações Nutricionais</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Calorias</Label>
                          <div className="text-2xl font-bold text-orange-600">320 kcal</div>
                        </div>
                        <div>
                          <Label>Proteína</Label>
                          <div className="text-2xl font-bold text-blue-600">25g</div>
                        </div>
                        <div>
                          <Label>Carboidratos</Label>
                          <div className="text-2xl font-bold text-green-600">15g</div>
                        </div>
                        <div>
                          <Label>Gordura</Label>
                          <div className="text-2xl font-bold text-purple-600">18g</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Ingredients */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Ingredientes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {ingredients.map((ingredient, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                            <span>{ingredient}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeIngredient(index)}
                            >
                              ×
                            </Button>
                          </div>
                        ))}
                        <div className="flex space-x-2">
                          <Input
                            value={newIngredient}
                            onChange={(e) => setNewIngredient(e.target.value)}
                            placeholder="Adicionar ingrediente"
                            onKeyPress={(e) => e.key === 'Enter' && addIngredient()}
                          />
                          <Button onClick={addIngredient} size="sm">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}