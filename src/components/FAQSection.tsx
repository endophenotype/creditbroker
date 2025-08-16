import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { HelpCircle } from "lucide-react"

const FAQSection = () => {
  const faqs = [
    {
      question: "Как повысить шанс на одобрение кредита?",
      answer: "Основные факторы для повышения шансов: стабильный доходы последние 6 месяцев, отсутствие просрочек в течение последнего года, низкая долговая нагрузка (не более 50% от дохода), положительная кредитная история. Мы поможем правильно подготовить документы и выбрать банк с лояльными требованиями к вашей ситуации."
    },
    {
      question: "Какие документы нужны для получения кредита?",
      answer: "Стандартный пакет документов включает: паспорт, справку о доходах или справку 2-НДФЛ, трудовую книжку или трудовой договор, для ипотеки дополнительно документы на недвижимость. В некоторых банках можно получить кредит только по паспорту и двум документам. Мы подскажем оптимальный набор документов для вашей ситуации."
    },
    {
      question: "Сколько стоят ваши услуги?",
      answer: "Консультация и подбор кредитных программ - бесплатно. Комиссия взимается только при успешном получении кредита и составляет 1-2% от суммы кредита. Никаких скрытых платежей и предоплат. Вы платите только за результат."
    },
    {
      question: "Можете ли вы помочь с плохой кредитной историей?",
      answer: "Да, это наша специализация. У нас есть банки-партнеры, которые работают с проблемной кредитной историей. Мы поможем даже при наличии просрочек, списанных долгов и статусе банкрота. Главное - стабильный доход на текущий момент."
    },
    {
      question: "Как быстро можно получить решение по кредиту?",
      answer: "Предварительное решение по кредиту можно получить в течение 1-3 дней. Полное оформление занимает 5-7 рабочих дней для потребительских кредитов и 10-14 дней для ипотеки. В некоторых банках возможно экспресс-рассмотрение за 1 день."
    },
    {
      question: "Гарантируете ли вы одобрение кредита?",
      answer: "Мы не можем дать 100% гарантию, так как окончательное решение принимает банк. Однако наш опыт позволяет добиваться одобрения в 90% случаев благодаря правильному подбору банка и грамотной подготовке документов. Если кредит не одобрят, вы ничего не платите."
    }
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl mb-6">Часто задаваемые вопросы</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ответы на самые популярные вопросы о получении кредитов и ипотеки
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-center justify-center">
                <HelpCircle className="h-6 w-6 text-primary" />
                Популярные вопросы
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="border border-border rounded-lg px-6 hover:bg-muted/50 transition-colors"
                  >
                    <AccordionTrigger className="text-left font-medium hover:no-underline py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
          
          {/* Additional help */}
          <div className="text-center mt-12 animate-fade-in">
            <div className="bg-primary/5 rounded-xl p-8">
              <h3 className="font-heading text-2xl font-semibold mb-4">Не нашли ответ на свой вопрос?</h3>
              <p className="text-muted-foreground mb-6">
                Наши эксперты ответят на любые вопросы о кредитах и ипотеке
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="#application"
                  className="inline-flex items-center justify-center h-11 px-8 rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover transition-colors font-medium"
                                >
                  Связаться с консультантом
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQSection