import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, TrendingDown, Phone, Building, Shield, Clock } from "lucide-react"

const WhyUsSection = () => {
  const advantages = [
    {
      icon: CheckCircle,
      title: "Одобрение в 90% случаев",
      description: "Даже с проблемной кредитной историей",
      color: "text-success"
    },
    {
      icon: TrendingDown,
      title: "Снижение ставки на 2-3%",
      description: "В среднем экономим клиентам до 500 000 рублей",
      color: "text-accent"
    },
    {
      icon: Phone,
      title: "Бесплатная консультация",
      description: "Анализ вашей ситуации и подбор оптимальных решений",
      color: "text-primary"
    },
    {
      icon: Building,
      title: "Работаем со всеми банками",
      description: "ТОП-20 банков-партнеров для лучших условий",
      color: "text-primary"
    },
    {
      icon: Shield,
      title: "Конфиденциально",
      description: "Без лишних запросов в бюро кредитных историй",
      color: "text-success"
    },
    {
      icon: Clock,
      title: "Быстрое решение",
      description: "От заявки до одобрения — всего 1-3 дня",
      color: "text-accent"
    }
  ]

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl mb-6">Почему выбирают нас?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Мы превращаем сложный процесс получения кредита в простую и понятную процедуру
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {advantages.map((advantage, index) => {
            const IconComponent = advantage.icon
            return (
              <Card 
                key={index} 
                className="shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 border-0 bg-white animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <IconComponent className={`h-8 w-8 ${advantage.color}`} />
                  </div>
                  <CardTitle className="text-xl font-heading">{advantage.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    {advantage.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
        
        {/* Statistics */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="animate-fade-in">
            <div className="font-heading text-4xl md:text-5xl font-bold text-primary mb-2">13</div>
            <div className="text-muted-foreground">лет на рынке</div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="font-heading text-4xl md:text-5xl font-bold text-success mb-2">1000+</div>
            <div className="text-muted-foreground">довольных клиентов</div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="font-heading text-4xl md:text-5xl font-bold text-accent mb-2">20+</div>
            <div className="text-muted-foreground">банков-партнеров</div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="font-heading text-4xl md:text-5xl font-bold text-primary mb-2">90%</div>
            <div className="text-muted-foreground">одобрений</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUsSection