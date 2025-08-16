import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";
import React from "react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: React.ReactNode;
  description: React.ReactNode;
  features: React.ReactNode;
  button: {
    text: string;
    variant?: "link" | "default" | "destructive" | "outline" | "secondary" | "ghost" | "hero" | "accent" | "success";
  };
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  description,
  features,
  button,
}) => (
  <Card className="shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        {icon}
        {title}
      </CardTitle>
      <CardDescription>
        {description}
      </CardDescription>
    </CardHeader>
    <CardContent className="flex flex-col grow">
      {features}
      <div className="mt-auto">
        <Button variant={button.variant || "hero"} className="w-full">
          {button.text}
        </Button>
      </div>
    </CardContent>
  </Card>
);

export default ServiceCard;