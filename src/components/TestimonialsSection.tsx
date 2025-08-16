import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"
import { useState, useEffect } from "react"

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const testimonials = [
    {
      name: "Анна Петрова",
      role: "Мать двоих детей",
      avatar: "AP",
      content: "Спасибо огромное за помощь! У меня была плохая кредитная история из-за болезни, но ребята смогли найти банк, который одобрил ипотеку. Теперь у нас есть свой дом!",
      amount: "3.2 млн ₽",
      bank: "ВТБ",
      rating: 5
    },
    {
      name: "Дмитрий Козлов",
      role: "Предприниматель",
      avatar: "ДК",
      content: "Отличная работа! Снизили ставку с 16% до 12.5% и помогли получить кредит для расширения бизнеса. Очень профессиональный подход и быстрое решение вопросов.",
      amount: "2.8 млн ₽",
      bank: "Сбербанк",
      rating: 5
    },
    {
      name: "Елена Смирнова",
      role: "Учитель",
      avatar: "ЕС",
      content: "Долго не могла получить ипотеку в банках напрямую. Обратилась к брокерам - и уже через неделю было одобрение! Очень довольна сервисом и результатом.",
      amount: "4.1 млн ₽",
      bank: "Альфа-Банк",
      rating: 5
    },
    {
      name: "Михаил Волков",
      role: "IT-специалист",
      avatar: "МВ",
      content: "Рефинансировал ипотеку и снизил платеж на 15 000 рублей в месяц. За год уже сэкономил 180 000! Рекомендую всем, кто хочет снизить финансовую нагрузку.",
      amount: "5.5 млн ₽",
      bank: "Тинькофф",
      rating: 5
    }
  ]
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    
    return () => clearInterval(timer)
  }, [testimonials.length])
  
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl mb-6">Отзывы наших клиентов</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Реальные истории людей, которые получили кредиты с нашей помощью
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {/* Slider */}
          <div className="relative overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <Card className="shadow-strong border-0 bg-gradient-to-br from-white to-primary/5">
                    <CardContent className="p-8 md:p-12">
                      <div className="text-center">
                        <Quote className="h-12 w-12 text-accent mx-auto mb-6 opacity-50" />
                        
                        <div className="flex justify-center mb-6">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 text-accent fill-current" />
                          ))}
                        </div>
                        
                        <blockquote className="text-lg md:text-xl text-foreground/90 mb-8 italic leading-relaxed">
                          "{testimonial.content}"
                        </blockquote>
                        
                        <div className="flex items-center justify-center gap-4 mb-6">
                          <Avatar className="h-16 w-16">
                            <AvatarImage src="" alt={testimonial.name} />
                            <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
                              {testimonial.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="text-left">
                            <div className="font-heading font-semibold text-lg">{testimonial.name}</div>
                            <div className="text-muted-foreground">{testimonial.role}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-center gap-6 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-success rounded-full"></div>
                            <span className="text-muted-foreground">Сумма:</span>
                            <span className="font-semibold text-success">{testimonial.amount}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="text-muted-foreground">Банк:</span>
                            <span className="font-semibold text-primary">{testimonial.bank}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
          
          {/* Navigation dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-primary w-8' 
                    : 'bg-muted hover:bg-primary/50'
                }`}
              />
            ))}
          </div>
          
          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center">
            <div className="animate-fade-in">
              <div className="font-heading text-3xl md:text-4xl font-bold text-success mb-2">98%</div>
              <div className="text-muted-foreground">довольных клиентов</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">2.3%</div>
              <div className="text-muted-foreground">средние снижения ставки</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="font-heading text-3xl md:text-4xl font-bold text-accent mb-2">24ч</div>
              <div className="text-muted-foreground">среднее время одобрения</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection