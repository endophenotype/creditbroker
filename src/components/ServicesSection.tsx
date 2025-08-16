import ServiceCard from "./ServiceCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Home, CreditCard, Building2, Calendar, FileText, PiggyBank } from "lucide-react"

const ServicesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl mb-6">Наши услуги</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Полный спектр услуг для решения ваших финансовых задач
          </p>
        </div>
        
        <Tabs defaultValue="mortgage" className="w-full max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-12 h-auto p-2">
            <TabsTrigger value="mortgage" className="flex items-center gap-2 py-4 px-6 text-base">
              <Home className="h-5 w-5" />
              Ипотека
            </TabsTrigger>
            <TabsTrigger value="credits" className="flex items-center gap-2 py-4 px-6 text-base">
              <CreditCard className="h-5 w-5" />
              Кредиты
            </TabsTrigger>
            <TabsTrigger value="additional" className="flex items-center gap-2 py-4 px-6 text-base">
              <Building2 className="h-5 w-5" />
              Дополнительно
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="mortgage" className="animate-scale-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ServiceCard
                icon={<Home className="h-6 w-6 text-primary" />}
                title="Подбор выгодной ставки"
                description="Находим лучшие предложения среди 20+ банков-партнеров"
                features={
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      Ставки от 8.5% годовых
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      Сроки до 30 лет
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      Первоначальный взнос от 10%
                    </li>
                  </ul>
                }
                button={{ text: "Подобрать ипотеку", variant: "hero" }}
              />
              <ServiceCard
                icon={<FileText className="h-6 w-6 text-primary" />}
                title="Одобрение с плохой КИ"
                description="Помогаем получить ипотеку даже с проблемной кредитной историей"
                features={
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      Работа с просрочками
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      Поручительство
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      Альтернативные программы
                    </li>
                  </ul>
                }
                button={{ text: "Узнать возможности", variant: "success" }}
              />
              <ServiceCard
                icon={<PiggyBank className="h-6 w-6 text-primary" />}
                title="Рефинансирование"
                description="Снижаем ставку по действующей ипотеке и уменьшаем платеж"
                features={
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      Экономия до 30%
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      Быстрое оформление
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      Минимум документов
                    </li>
                  </ul>
                }
                button={{ text: "Рефинансировать", variant: "accent" }}
              />
            </div>
          </TabsContent>
          
          <TabsContent value="credits" className="animate-scale-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ServiceCard
                icon={<CreditCard className="h-6 w-6 text-primary" />}
                title="Потребительские кредиты"
                description="Быстрые кредиты на любые цели без справок о доходах"
                features={
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      До 5 млн рублей
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Ставки от 11.9%
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Решение за 1 день
                    </li>
                  </ul>
                }
                button={{ text: "Получить кредит", variant: "hero" }}
              />
              
              <ServiceCard
                icon={<Building2 className="h-6 w-6 text-primary" />}
                title="Автокредиты"
                description="Выгодное автокредитование на новые и подержанные автомобили"
                features={
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Первоначальный взнос от 0%
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Сроки до 7 лет
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Страхование в подарок
                    </li>
                  </ul>
                }
                button={{ text: "Купить авто", variant: "hero" }}
              />
              
              <ServiceCard
                icon={<Building2 className="h-6 w-6 text-primary" />}
                title="Кредиты для бизнеса"
                description="Финансирование для развития вашего бизнеса и стартапов"
                features={
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      До 15 млн рублей
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Льготные программы
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      Без залога
                    </li>
                  </ul>
                }
                button={{ text: "Развивать бизнес", variant: "hero" }}
              />
            </div>
          </TabsContent>
          
          <TabsContent value="additional" className="animate-scale-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <ServiceCard
                icon={<Calendar className="h-6 w-6 text-primary" />}
                title="Кредитные каникулы"
                description="Временная отсрочка платежей по действующим кредитам"
                features={
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      Снижение нагрузки
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      Законное оформление
                    </li>
                  </ul>
                }
                button={{ text: "Оформить каникулы", variant: "success" }}
              />
              
              <ServiceCard
                icon={<FileText className="h-6 w-6 text-primary" />}
                title="Списание долгов"
                description="Легальное списание просроченной задолженности через банкротство"
                features={
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      Полное списание
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      Сохранение имущества
                    </li>
                  </ul>
                }
                button={{ text: "Списать долги", variant: "success" }}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}

export default ServicesSection