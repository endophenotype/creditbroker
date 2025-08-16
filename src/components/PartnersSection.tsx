import { Card, CardContent } from "@/components/ui/card"

const PartnersSection = () => {
  const banks = [
    { name: "Сбербанк", logo: "🏦" },
    { name: "ВТБ", logo: "🏛️" },
    { name: "Альфа-Банк", logo: "🏦" },
    { name: "Тинькофф", logo: "💳" },
    { name: "Газпромбанк", logo: "⛽" },
    { name: "Открытие", logo: "🔓" },
    { name: "Райффайзен", logo: "🏦" },
    { name: "ЮниКредит", logo: "🏛️" },
    { name: "Росбанк", logo: "🇷🇺" },
    { name: "ФК Открытие", logo: "🔑" },
    { name: "МТС Банк", logo: "📱" },
    { name: "Почта Банк", logo: "📮" }
  ]

  return (
    <section className="py-16 bg-background border-t">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="font-heading text-3xl md:text-4xl mb-4">Наши банки-партнеры</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Работаем с ведущими банками России для поиска лучших условий
          </p>
        </div>
        
        <Card className="shadow-soft max-w-5xl mx-auto">
          <CardContent className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {banks.map((bank, index) => (
                <div 
                  key={index}
                  className="flex flex-col items-center justify-center p-4 rounded-lg hover:bg-muted/50 transition-all duration-300 hover:scale-105 animate-scale-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="text-3xl mb-2">{bank.logo}</div>
                  <div className="text-sm font-medium text-center">{bank.name}</div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-8 pt-6 border-t">
              <p className="text-muted-foreground">
                <span className="font-semibold text-primary">20+ банков-партнеров</span> для подбора оптимальных условий кредитования
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export default PartnersSection