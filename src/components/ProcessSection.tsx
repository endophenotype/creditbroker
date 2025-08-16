import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";
import { FileText, Search, CheckCircle, CreditCard } from "lucide-react";

import { useScrollToElement } from "@/hooks/useScrollToElement";

const ProcessSection = () => {
  const scrollToApplication = useScrollToElement("application");
  const steps = [
    {
      icon: FileText,
      title: "Заявка",
      description:
        "Заполните простую форму заявки всего за 5 минут. Никаких лишних справок и документов.",
      time: "5 минут",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: Search,
      title: "Анализ",
      description:
        "Наши эксперты подбирают лучшие варианты среди всех банков-партнеров специально для вас.",
      time: "2-4 часа",
      color: "bg-yellow-50 text-yellow-600",
    },
    {
      icon: CheckCircle,
      title: "Одобрение",
      description:
        "Помогаем с документами и сопровождаем весь процесс до получения положительного решения.",
      time: "1-3 дня",
      color: "bg-green-50 text-green-600",
    },
    {
      icon: CreditCard,
      title: "Получение денег",
      description:
        "Деньги поступают на вашу карту или счёт. Начинаете пользоваться средствами сразу.",
      time: "В тот же день",
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl mb-6">
            Как мы работаем
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Простой и прозрачный процесс получения кредита за 4 шага
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Desktop version */}
          <div className="hidden md:block">
            <div className="relative">
              {/* Progress line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-muted transform -translate-y-1/2 z-0">
                <div className="h-full bg-gradient-primary w-full rounded-full"></div>
              </div>

              {/* Steps */}
              <div className="relative grid grid-cols-4 gap-8 z-10">
                {steps.map((step, index) => {
                  const IconComponent = step.icon;
                  return (
                    <div
                      key={index}
                      className="text-center animate-scale-in"
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      <div className="relative mx-auto w-20 h-20 mb-6">
                        <div
                          className={`w-full h-full rounded-full ${step.color} flex items-center justify-center shadow-soft`}
                        >
                          <IconComponent className="h-8 w-8" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <h3 className="font-heading text-xl font-semibold mb-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-2">
                        {step.description}
                      </p>
                      <div className="text-accent font-semibold text-sm">
                        {step.time}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile version */}
          <div className="md:hidden space-y-6">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <Card
                  key={index}
                  className="shadow-soft animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div
                          className={`w-16 h-16 rounded-full ${step.color} flex items-center justify-center`}
                        >
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <div>
                        <CardTitle className="text-lg">{step.title}</CardTitle>
                        <div className="text-accent font-semibold text-sm">
                          {step.time}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center mt-16 animate-fade-in">
            <Button variant="hero" size="xl" onClick={scrollToApplication}>
              Начать процесс получения кредита
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              Консультация бесплатная • Никаких обязательств • Результат за 24
              часа
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
