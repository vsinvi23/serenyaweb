import { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export const ServiceCard = ({
  icon: Icon,
  title,
  description,
  features,
}: ServiceCardProps) => {
  return (
    <div
      className="
        relative
        rounded-2xl
        p-6
        border
        border-softgrey
        bg-white
        shadow-sm
        hover:shadow-md
        hover:border-terracotta/40
        transition-all
        duration-300
        motion-reduce:transition-none
        flex
        flex-col
        h-full
      "
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon + Title */}
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-terracotta/10 w-10 h-10 rounded-lg flex items-center justify-center">
            <Icon className="w-5 h-5 text-terracotta" />
          </div>
          <h3
            className="font-serif text-charcoal"
            style={{
              fontWeight: 500,
              fontSize: "18px",
            }}
          >
            {title}
          </h3>
        </div>

        <p
          className="font-sans text-charcoal/70 mb-6"
          style={{
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: "15px",
          }}
        >
          {description}
        </p>

        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-2 font-sans text-charcoal/70"
              style={{
                fontWeight: 400,
                fontSize: "14px",
              }}
            >
              <Check className="w-4 h-4 text-olive flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
