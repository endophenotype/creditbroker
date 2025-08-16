import { Button } from "@/components/ui/enhanced-button";
import { Phone, Shield, Users, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-family-home.jpg";

import { useScrollToElement } from "@/hooks/useScrollToElement";

const HeroSection = () => {
  const scrollToApplication = useScrollToElement("application");
  const scrollToCalculator = useScrollToElement("calculator");
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-primary/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="animate-fade-in">
            <h1 className="hero-text text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              Получите одобрение кредита или ипотеки с нами —{" "}
              <span className="text-accent">
                даже с плохой кредитной историей
              </span>
            </h1>

            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
              Снижаем ставки, увеличиваем шансы на одобрение, экономим ваше
              время
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                variant="accent"
                size="xl"
                className="animate-scale-in"
                onClick={scrollToApplication}
              >
                <Phone className="mr-2 h-5 w-5" />
                Бесплатная консультация
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="border-white bg-primary text-white hover:shadow-accent hover:scale-105 hover:bg-white hover:text-primary"
                onClick={scrollToCalculator}
              >
                Рассчитать кредит
              </Button>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="animate-slide-up grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <Shield className="h-8 w-8 text-accent mr-3" />
              <div className="text-left">
                <div className="font-heading font-semibold text-lg">
                  Работаем с 2010 года
                </div>
                <div className="text-white/80">Проверенная репутация</div>
              </div>
            </div>

            <div className="flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <Users className="h-8 w-8 text-accent mr-3" />
              <div className="text-left">
                <div className="font-heading font-semibold text-lg">
                  1000+ довольных клиентов
                </div>
                <div className="text-white/80">Успешных сделок</div>
              </div>
            </div>

            <div className="flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <TrendingUp className="h-8 w-8 text-accent mr-3" />
              <div className="text-left">
                <div className="font-heading font-semibold text-lg">
                  90% одобрений
                </div>
                <div className="text-white/80">Высокий процент успеха</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
