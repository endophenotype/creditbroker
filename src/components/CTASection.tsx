import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/enhanced-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Shield, UserCheck, Headphones, Phone, MessageCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const CTASection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    loanType: "",
    amount: "",
    comment: ""
  })
  
  const { toast } = useToast()
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Простая валидация
    if (!formData.name || !formData.phone || !formData.loanType) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните обязательные поля",
        variant: "destructive"
      })
      return
    }
    
    // Здесь должна быть отправка данных на сервер
    console.log("Form submitted:", formData)
    
    toast({
      title: "Заявка отправлена!",
      description: "Наш менеджер свяжется с вами в течение 15 минут",
    })
    
    // Очистка формы
    setFormData({
      name: "",
      phone: "",
      loanType: "",
      amount: "",
      comment: ""
    })
  }
  
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }
  
  // Простая маска для телефона
  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '')
    if (digits.length <= 1) return digits
    if (digits.length <= 4) return `+7 (${digits.slice(1)}`
    if (digits.length <= 7) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4)}`
    if (digits.length <= 9) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`
    return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`
  }

  return (
    <section id="application" className="py-20 bg-gradient-to-br from-primary to-primary-hover text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-accent rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white rounded-full blur-xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="hero-text text-4xl md:text-5xl mb-6">Получите кредит уже сегодня</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Оставьте заявку и получите персональное предложение от наших экспертов
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Форма заявки */}
          <Card className="shadow-strong border-0 animate-scale-in">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Подать заявку</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-base font-medium">
                    Ваше имя *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Введите ваше имя"
                    className="mt-2"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone" className="text-base font-medium">
                    Номер телефона *
                  </Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", formatPhone(e.target.value))}
                    placeholder="+7 (999) 123-45-67"
                    className="mt-2"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="loanType" className="text-base font-medium">
                    Тип заявки *
                  </Label>
                  <Select value={formData.loanType} onValueChange={(value) => handleInputChange("loanType", value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Выберите тип заявки" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mortgage">Ипотека</SelectItem>
                      <SelectItem value="consumer">Потребительский кредит</SelectItem>
                      <SelectItem value="auto">Автокредит</SelectItem>
                      <SelectItem value="business">Кредит для бизнеса</SelectItem>
                      <SelectItem value="refinance">Рефинансирование</SelectItem>
                      <SelectItem value="other">Другое</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="amount" className="text-base font-medium">
                    Желаемая сумма
                  </Label>
                  <Input
                    id="amount"
                    value={formData.amount}
                    onChange={(e) => handleInputChange("amount", e.target.value)}
                    placeholder="Например, 2 000 000"
                    className="mt-2"
                  />
                </div>
                
                <div>
                  <Label htmlFor="comment" className="text-base font-medium">
                    Комментарий
                  </Label>
                  <Textarea
                    id="comment"
                    value={formData.comment}
                    onChange={(e) => handleInputChange("comment", e.target.value)}
                    placeholder="Расскажите о вашей ситуации..."
                    className="mt-2 min-h-[100px]"
                  />
                </div>
                
                <Button type="submit" variant="accent" size="xl" className="w-full">
                  Отправить заявку
                </Button>
                
                <p className="text-xs text-muted-foreground text-center">
                  Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                </p>
              </form>
            </CardContent>
          </Card>
          
          {/* Доверительные элементы */}
          <div className="space-y-8 animate-slide-up">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="font-heading text-2xl font-semibold mb-6">Гарантии надежности</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                    <Shield className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold">Гарантия конфиденциальности</div>
                    <div className="text-white/80 text-sm">Ваши данные защищены и не передаются третьим лицам</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                    <UserCheck className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold">Персональный менеджер</div>
                    <div className="text-white/80 text-sm">Закрепленный специалист ведет вашу сделку до конца</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                    <Headphones className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold">Поддержка 24/7</div>
                    <div className="text-white/80 text-sm">Отвечаем на вопросы в любое время</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Контакты */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="font-heading text-xl font-semibold mb-4">Свяжитесь с нами прямо сейчас</h3>
              
              <div className="space-y-3">
                <a 
                  href="tel:+7-800-123-45-67" 
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Phone className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-medium">8 (800) 123-45-67</div>
                    <div className="text-white/80 text-sm">Бесплатный звонок по России</div>
                  </div>
                </a>
                
                <a 
                  href="mailto:info@creditbroker.ru" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <MessageCircle className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-medium">info@creditbroker.ru</div>
                    <div className="text-white/80 text-sm">Быстрые ответы по электронной почте</div>
                  </div>
                </a>
              </div>
            </div>
            
            {/* Статистика */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="font-heading text-3xl font-bold text-accent mb-1">15 мин</div>
                <div className="text-white/80 text-sm">время ответа</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="font-heading text-3xl font-bold text-accent mb-1">0 ₽</div>
                <div className="text-white/80 text-sm">за консультацию</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection