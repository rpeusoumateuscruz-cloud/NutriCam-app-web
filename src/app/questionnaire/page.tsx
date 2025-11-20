'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function QuestionnairePage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    height: '',
    weight: '',
    goal: '',
    activity: '',
    preferences: '',
    restrictions: ''
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      // Aqui você pode salvar os dados no Supabase ou localStorage
      // Por enquanto, vamos apenas redirecionar para o dashboard
      localStorage.setItem('userProfile', JSON.stringify(formData))
      window.location.href = '/dashboard'
    } catch (error) {
      console.error('Erro ao salvar questionário:', error)
    }
  }

  const steps = [
    {
      title: 'Qual é a sua idade?',
      field: 'age',
      type: 'number',
      placeholder: 'Digite sua idade',
      min: 17,
      max: 70,
      required: true
    },
    {
      title: 'Qual é o seu gênero?',
      field: 'gender',
      type: 'select',
      options: [
        { value: 'masculino', label: 'Masculino' },
        { value: 'feminino', label: 'Feminino' },
        { value: 'outro', label: 'Outro' }
      ]
    },
    {
      title: 'Qual é a sua altura?',
      field: 'height',
      type: 'number',
      placeholder: 'Digite em cm',
      required: true
    },
    {
      title: 'Qual é o seu peso atual?',
      field: 'weight',
      type: 'number',
      placeholder: 'Digite em kg',
      required: true
    },
    {
      title: 'Qual é o seu objetivo principal?',
      field: 'goal',
      type: 'select',
      options: [
        { value: 'perder-peso', label: 'Perder peso' },
        { value: 'ganhar-massa', label: 'Ganhar massa muscular' },
        { value: 'manter', label: 'Manter peso' },
        { value: 'melhorar-saude', label: 'Melhorar saúde geral' }
      ]
    },
    {
      title: 'Qual é o seu nível de atividade física?',
      field: 'activity',
      type: 'select',
      options: [
        { value: 'sedentario', label: 'Sedentário' },
        { value: 'leve', label: 'Atividade leve (1-2x/semana)' },
        { value: 'moderado', label: 'Atividade moderada (3-4x/semana)' },
        { value: 'intenso', label: 'Atividade intensa (5-6x/semana)' },
        { value: 'atleta', label: 'Atleta profissional' }
      ]
    },
    {
      title: 'Quais são suas preferências alimentares?',
      field: 'preferences',
      type: 'select',
      options: [
        { value: 'omnivoro', label: 'Onívoro (tudo)' },
        { value: 'vegetariano', label: 'Vegetariano (sem carne)' },
        { value: 'vegano', label: 'Vegano (sem produtos animais)' },
        { value: 'low-carb', label: 'Low Carb (baixo em carboidratos)' },
        { value: 'cetogenica', label: 'Cetogênica (muito baixo em carboidratos)' }
      ]
    },
    {
      title: 'Você tem restrições alimentares?',
      field: 'restrictions',
      type: 'text',
      placeholder: 'Ex: lactose, glúten, nozes... (opcional)'
    }
  ]

  const currentStepData = steps[currentStep]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>NUTRICAM</CardTitle>
          <CardDescription>
            Passo {currentStep + 1} de {steps.length}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold mb-4">{currentStepData.title}</h2>
              {currentStepData.type === 'select' ? (
                <Select onValueChange={(value) => handleInputChange(currentStepData.field, value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {currentStepData.options?.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  type={currentStepData.type}
                  placeholder={currentStepData.placeholder}
                  value={formData[currentStepData.field as keyof typeof formData]}
                  onChange={(e) => handleInputChange(currentStepData.field, e.target.value)}
                  min={currentStepData.min}
                  max={currentStepData.max}
                  required={currentStepData.required}
                />
              )}
            </div>
            <div className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrev}
                disabled={currentStep === 0}
              >
                Anterior
              </Button>
              {currentStep < steps.length - 1 ? (
                <Button type="button" onClick={handleNext}>
                  Próximo
                </Button>
              ) : (
                <Button type="submit">
                  Finalizar
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}