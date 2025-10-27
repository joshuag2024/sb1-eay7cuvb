import React from 'react';

interface DealHeaderProps {
  title: string;
  price: number;
}

export function DealHeader({ title, price }: DealHeaderProps) {
  return (
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-lg font-semibold">{title}</h3>
      <span className="text-green-600 font-semibold">
        ${price.toLocaleString()}
      </span>
    </div>
  );
}