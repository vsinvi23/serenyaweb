import React from "react";

interface MethodologyStepProps {
  number: number;
  title: string;
  description: string;
}

export const MethodologyStep = ({ number, title, description }: MethodologyStepProps) => {
  return (
    <div
      className="group relative w-full rounded-2xl p-8 pt-12 border border-softgrey bg-white shadow-sm transition-shadow duration-300 hover:shadow-md motion-reduce:transition-none"
    >
      {/* 🔸 Step Badge */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-terracotta text-charcoal font-bold text-lg shadow-sm border border-white">
        {number}
      </div>

      {/* 🔸 Step Content */}
      <div className="text-center">
        <h3 className="font-serif text-xl font-semibold mb-3 text-charcoal">
          {title}
        </h3>
        <p className="font-sans text-charcoal/70 text-sm leading-relaxed">
          {description}
        </p>
      </div>

      {/* 🔸 Accent Line */}
      <div className="mt-6 h-[2px] w-16 mx-auto bg-olive rounded-full" />
    </div>
  );
};
