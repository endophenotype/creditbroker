import { Button } from "@/components/ui/enhanced-button";
import { Separator } from "@/components/ui/separator";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Youtube,
  Clock,
  Shield,
} from "lucide-react";

import { useScrollToElement } from "@/hooks/useScrollToElement";

const Footer = ({ onPrivacyClick, onTermsClick }) => {
  const scrollToApplication = useScrollToElement("application");
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Компания */}
          <div className="space-y-4">
            <h3 className="font-heading text-xl font-semibold">КредитБрокер</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Профессиональные услуги кредитного и ипотечного брокериджа.
              Помогаем получить кредиты даже с плохой кредитной историей.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-accent" />
              <span>Лицензия ЦБ РФ</span>
            </div>
          </div>

          {/* Услуги */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Услуги</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#application"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Ипотечное кредитование
                </a>
              </li>
              <li>
                <a
                  href="#application"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Потребительские кредиты
                </a>
              </li>
              <li>
                <a
                  href="#application"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Автокредитование
                </a>
              </li>
              <li>
                <a
                  href="#application"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Кредиты для бизнеса
                </a>
              </li>
              <li>
                <a
                  href="#application"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Рефинансирование
                </a>
              </li>
              <li>
                <a
                  href="#application"
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Кредитные каникулы
                </a>
              </li>
            </ul>
          </div>

          {/* Контакты */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Контакты</h4>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+7-800-123-45-67"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors"
              >
                <Phone className="h-4 w-4" />8 (800) 123-45-67
              </a>
              <a
                href="mailto:info@creditbroker.ru"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@creditbroker.ru
              </a>
              <div className="flex items-start gap-3 text-primary-foreground/80">
                <MapPin className="h-4 w-4 mt-0.5" />
                <div>
                  г. Москва, ул. Тверская, 12
                  <br />
                  БЦ "Центральный", офис 1205
                </div>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Clock className="h-4 w-4" />
                Пн-Пт: 9:00-20:00, Сб-Вс: 10:00-18:00
              </div>
            </div>
          </div>

          {/* Социальные сети */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">
              Мы в соцсетях
            </h4>
            <div className="space-y-3">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                Вконтакте
              </a>
              <a
                href="https://youtube.com/creditbroker"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors text-sm"
              >
                <Youtube className="h-4 w-4" />
                YouTube (разбор кейсов)
              </a>
            </div>

            {/* CTA в футере */}
            <div className="pt-4">
              <Button
                variant="accent"
                size="sm"
                className="w-full"
                onClick={scrollToApplication}
              >
                Бесплатная консультация
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/20" />

        {/* Нижняя часть футера */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <div className="flex flex-col md:flex-row gap-4">
            <span>© 2024 КредитБрокер. Все права защищены.</span>
            <div className="flex gap-4">
              <a
                href="#"
                onClick={onPrivacyClick}
                className="hover:text-accent transition-colors"
              >
                Политика конфиденциальности
              </a>
              <a
                href="#"
                onClick={onTermsClick}
                className="hover:text-accent transition-colors"
              >
                Пользовательское соглашение
              </a>
            </div>
          </div>

          <div className="text-xs text-center md:text-right">
            <p>Не является публичной офертой</p>
            <p>Окончательные условия определяются банком</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
