import React from 'react';
import { TrendingUp, Users, Building2, MessageSquare } from 'lucide-react';

interface DashboardStatsProps {
  stats: {
    totalDeals: number;
    activeConnections: number;
    propertyViews: number;
    messagesSent: number;
    responseRate: number;
  };
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        icon={<Building2 className="w-8 h-8 text-blue-600" />}
        label="Total Deals"
        value={stats.totalDeals}
      />
      <StatCard
        icon={<Users className="w-8 h-8 text-green-600" />}
        label="Active Connections"
        value={stats.activeConnections}
      />
      <StatCard
        icon={<TrendingUp className="w-8 h-8 text-purple-600" />}
        label="Property Views"
        value={stats.propertyViews}
      />
      <StatCard
        icon={<MessageSquare className="w-8 h-8 text-orange-600" />}
        label="Response Rate"
        value={`${stats.responseRate}%`}
      />
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number | string;
}

function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        {icon}
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <h3 className="text-gray-600 font-medium">{label}</h3>
    </div>
  );
}