// components/FeaturesSection.js
'use client';
import React from 'react';
import { Sprout, DollarSign, Award } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Sprout,
      title: "Farm-to-Table",
      description: "Straight from smallholder farms — minimal handling, full freshness.",
      bgColor: "from-green-50 to-emerald-50",
      borderColor: "border-green-100",
      iconBg: "bg-green-600"
    },
    {
      icon: DollarSign,
      title: "Fair Prices",
      description: "Fair compensation for farmers and competitive prices for customers.",
      bgColor: "from-green-50 to-emerald-50",
      borderColor: "border-green-100",
      iconBg: "bg-green-600"
    },
    {
      icon: Award,
      title: "Quality Assured",
      description: "Organic practices and quality checks to ensure the best produce.",
      bgColor: "from-purple-50 to-pink-50",
      borderColor: "border-purple-100",
      iconBg: "bg-purple-600"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className={`text-center p-6 rounded-2xl bg-gradient-to-br ${feature.bgColor} border ${feature.borderColor}`}
              >
                <div className={`w-16 h-16 ${feature.iconBg} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-slate-800">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;