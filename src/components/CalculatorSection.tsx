import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calculator, TrendingDown, Calendar } from "lucide-react";

import { useScrollToElement } from "@/hooks/useScrollToElement";

const CalculatorSection = () => {
  const scrollToApplication = useScrollToElement("application");
  const [loanAmount, setLoanAmount] = useState([1000000]);
  const [loanTerm, setLoanTerm] = useState([10]);
  const [downPayment, setDownPayment] = useState([20]);

  // Простой расчет ипотеки
  const calculateMortgage = () => {
    const principal = loanAmount[0] * (1 - downPayment[0] / 100);
    const monthlyRate = 0.095 / 12; // примерная ставка 9.5%
    const numPayments = loanTerm[0] * 12;

    const monthlyPayment =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);

    const totalAmount = monthlyPayment * numPayments;
    const overpayment = totalAmount - principal;

    return {
      monthlyPayment: Math.round(monthlyPayment),
      totalAmount: Math.round(totalAmount),
      overpayment: Math.round(overpayment),
      principal: Math.round(principal),
    };
  };

  // Простой расчет кредита
  const calculateCredit = () => {
    const principal = loanAmount[0];
    const monthlyRate = 0.15 / 12; // примерная ставка 15%
    const numPayments = loanTerm[0] * 12;

    const monthlyPayment =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);

    const totalAmount = monthlyPayment * numPayments;
    const overpayment = totalAmount - principal;

    return {
      monthlyPayment: Math.round(monthlyPayment),
      totalAmount: Math.round(totalAmount),
      overpayment: Math.round(overpayment),
      principal: Math.round(principal),
    };
  };

  const mortgageCalc = calculateMortgage();
  const creditCalc = calculateCredit();

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("ru-RU").format(num);
  };

  const formatLoanTerm = (years: number) => {
    const cases = [2, 0, 1, 1, 1, 2];
    const titles = ["год", "года", "лет"];
    return titles[(years % 100 > 4 && years % 100 < 20) ? 2 : cases[(years % 10 < 5) ? years % 10 : 5]];
  };

  return (
    <section id="calculator" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl mb-6">
            Калькулятор кредита
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Рассчитайте примерную сумму ежемесячного платежа и переплаты
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="mortgage" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 h-auto p-2 max-w-md mx-auto">
              <TabsTrigger
                value="mortgage"
                className="flex items-center gap-2 py-3 px-6"
              >
                <Calculator className="h-4 w-4" />
                Ипотека
              </TabsTrigger>
              <TabsTrigger
                value="credit"
                className="flex items-center gap-2 py-3 px-6"
              >
                <TrendingDown className="h-4 w-4" />
                Кредит
              </TabsTrigger>
            </TabsList>

            <TabsContent value="mortgage" className="animate-scale-in">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Форма расчета */}
                <Card className="shadow-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="h-5 w-5 text-primary" />
                      Параметры ипотеки
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label
                        htmlFor="mortgage-amount"
                        className="text-base font-medium mb-3 block"
                      >
                        Стоимость недвижимости: {formatNumber(loanAmount[0])} ₽
                      </Label>
                      <Slider
                        id="mortgage-amount"
                        min={1000000}
                        max={30000000}
                        step={100000}
                        value={loanAmount}
                        onValueChange={setLoanAmount}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>1 млн ₽</span>
                        <span>30 млн ₽</span>
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="mortgage-term"
                        className="text-base font-medium mb-3 block"
                      >
                        Срок кредита: {loanTerm[0]} {formatLoanTerm(loanTerm[0])}
                      </Label>
                      <Slider
                        id="mortgage-term"
                        min={3}
                        max={30}
                        step={1}
                        value={loanTerm}
                        onValueChange={setLoanTerm}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>3 года</span>
                        <span>30 лет</span>
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="down-payment"
                        className="text-base font-medium mb-3 block"
                      >
                        Первоначальный взнос: {downPayment[0]}%
                      </Label>
                      <Slider
                        id="down-payment"
                        min={10}
                        max={50}
                        step={5}
                        value={downPayment}
                        onValueChange={setDownPayment}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>10%</span>
                        <span>50%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Результаты */}
                <Card className="shadow-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-success" />
                      Результат расчета
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 rounded-lg bg-primary/5">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {formatNumber(mortgageCalc.monthlyPayment)} ₽
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Ежемесячный платеж
                        </div>
                      </div>

                      <div className="text-center p-4 rounded-lg bg-accent/10">
                        <div className="text-2xl font-bold text-accent mb-1">
                          {formatNumber(mortgageCalc.overpayment)} ₽
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Переплата
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Сумма кредита:
                        </span>
                        <span className="font-semibold">
                          {formatNumber(mortgageCalc.principal)} ₽
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Общая сумма выплат:
                        </span>
                        <span className="font-semibold">
                          {formatNumber(mortgageCalc.totalAmount)} ₽
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Процентная ставка:
                        </span>
                        <span className="font-semibold">от 9.5% годовых</span>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button
                        variant="hero"
                        className="w-full"
                        onClick={scrollToApplication}
                      >
                        Подать заявку на ипотеку
                      </Button>
                      <p className="text-xs text-muted-foreground text-center mt-2">
                        *Расчет носит информационный характер
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="credit" className="animate-scale-in">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Форма расчета кредита */}
                <Card className="shadow-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="h-5 w-5 text-primary" />
                      Параметры кредита
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label
                        htmlFor="credit-amount"
                        className="text-base font-medium mb-3 block"
                      >
                        Сумма кредита: {formatNumber(loanAmount[0])} ₽
                      </Label>
                      <Slider
                        id="credit-amount"
                        min={100000}
                        max={5000000}
                        step={50000}
                        value={loanAmount}
                        onValueChange={setLoanAmount}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>100 тыс ₽</span>
                        <span>5 млн ₽</span>
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="credit-term"
                        className="text-base font-medium mb-3 block"
                      >
                        Срок кредита: {loanTerm[0]} {formatLoanTerm(loanTerm[0])}
                      </Label>
                      <Slider
                        id="credit-term"
                        min={1}
                        max={7}
                        step={1}
                        value={loanTerm}
                        onValueChange={setLoanTerm}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>1 год</span>
                        <span>7 лет</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Результаты кредита */}
                <Card className="shadow-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-success" />
                      Результат расчета
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 rounded-lg bg-primary/5">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {formatNumber(creditCalc.monthlyPayment)} ₽
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Ежемесячный платеж
                        </div>
                      </div>

                      <div className="text-center p-4 rounded-lg bg-accent/10">
                        <div className="text-2xl font-bold text-accent mb-1">
                          {formatNumber(creditCalc.overpayment)} ₽
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Переплата
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Сумма кредита:
                        </span>
                        <span className="font-semibold">
                          {formatNumber(creditCalc.principal)} ₽
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Общая сумма выплат:
                        </span>
                        <span className="font-semibold">
                          {formatNumber(creditCalc.totalAmount)} ₽
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Процентная ставка:
                        </span>
                        <span className="font-semibold">от 11.9% годовых</span>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button
                        variant="hero"
                        className="w-full"
                        onClick={scrollToApplication}
                      >
                        Подать заявку на кредит
                      </Button>
                      <p className="text-xs text-muted-foreground text-center mt-2">
                        *Расчет носит информационный характер
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default CalculatorSection;
