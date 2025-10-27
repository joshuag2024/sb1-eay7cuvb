import React from 'react';
import { Statistic } from '../types';

interface StatisticItemProps {
  statistic: Statistic;
}

export function StatisticItem({ statistic }: StatisticItemProps) {
  return (
    <div className="text-white">
      <div className="text-3xl font-bold mb-1">{statistic.number}</div>
      <div className="text-secondary-200">{statistic.label}</div>
    </div>
  );
}