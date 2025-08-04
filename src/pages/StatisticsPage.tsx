"use client";

import React, { useEffect, useState } from 'react';
import { useDisasterStore } from '../zustand/useDisasterStore';
import { DisasterApiService } from '../services/api';
import { Disaster } from '../types/disaster';
import { GridLoader } from "react-spinners";

// Simple chart components using CSS and SVG
const StatCard = ({ 
  title, 
  value, 
  icon, 
  color = "blue",
  trend, 
  trendDirection = "up"
}: { 
  title: string, 
  value: string | number, 
  icon: string,
  color?: string,
  trend?: string,
  trendDirection?: "up" | "down" | "neutral"
}) => (
  <div className={`bg-white rounded-xl shadow-lg p-6 border-l-4 border-${color}-500 hover:shadow-xl transition-all duration-300 hover:scale-105`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
      {trend && (
          <div className={`flex items-center mt-2 text-sm ${
            trendDirection === "up" ? "text-green-600" : 
            trendDirection === "down" ? "text-red-600" : "text-gray-600"
          }`}>
            <span className="mr-1">
              {trendDirection === "up" ? "↗" : trendDirection === "down" ? "↘" : "→"}
            </span>
          {trend}
        </div>
      )}
      </div>
      <div className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center`}>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  </div>
);

const SimplePieChart = ({ data }: { data: Array<{ name: string, value: number, color: string }> }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Disasters by Type</h3>
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center">
              <div 
                className="w-4 h-4 rounded-full mr-3"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm font-medium text-gray-700">{item.name}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full"
                  style={{ 
                    width: `${(item.value / total) * 100}%`,
                    backgroundColor: item.color 
                  }}
                ></div>
              </div>
              <span className="text-sm text-gray-600 w-12 text-right">
                {item.value} ({((item.value / total) * 100).toFixed(1)}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const TimelineChart = ({ data }: { data: Array<{ month: string, count: number }> }) => {
  const maxCount = Math.max(...data.map(item => item.count));
  
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Disasters Timeline</h3>
      <div className="flex items-end space-x-2 h-32">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div 
              className="w-full bg-blue-500 rounded-t transition-all duration-300 hover:bg-blue-600"
              style={{ height: `${(item.count / maxCount) * 100}%` }}
            ></div>
            <span className="text-xs text-gray-600 mt-2 rotate-45 origin-left">
              {item.month}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const RecentEventsList = ({ disasters }: { disasters: Disaster[] }) => {
  const getDisasterIcon = (type: string) => {
    const icons: { [key: string]: string } = {
      flood: "🌊",
      earthquake: "🌋",
      cyclone: "🌀",
      landslide: "🏔️",
      fire: "🔥",
      drought: "☀️",
      tsunami: "🌊",
      other: "⚠️"
    };
    return icons[type.toLowerCase()] || icons.other;
  };

  const getSeverityColor = (type: string) => {
    const colors: { [key: string]: string } = {
      flood: "blue",
      earthquake: "red",
      cyclone: "yellow",
      landslide: "orange",
      fire: "red",
      drought: "orange",
      tsunami: "red",
      other: "gray"
    };
    return colors[type.toLowerCase()] || "gray";
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Events</h3>
      <div className="space-y-3">
        {disasters.slice(0, 8).map((disaster, index) => (
          <div key={disaster._id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
            <div className="text-2xl">{getDisasterIcon(disaster.disasterType)}</div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-gray-900">{disaster.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium bg-${getSeverityColor(disaster.disasterType)}-100 text-${getSeverityColor(disaster.disasterType)}-800`}>
                  {disaster.disasterType}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">{disaster.location}</p>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(disaster.timestamp).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatisticsPage = () => {
  const { disasters, loading, error, fetchDisasterStats } = useDisasterStore();
  const [stats, setStats] = useState<any>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      fetchDisasterStats();
    }, 30000);

    return () => clearInterval(interval);
  }, [autoRefresh, fetchDisasterStats]);

  // Fetch initial data
  useEffect(() => {
    fetchDisasterStats();
  }, [fetchDisasterStats]);

  // Calculate statistics from disasters data
  const calculateStats = () => {
    if (!disasters || disasters.length === 0) return null;

    const disasterTypes = disasters.reduce((acc, disaster) => {
      acc[disaster.disasterType] = (acc[disaster.disasterType] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });

    const typeData = Object.entries(disasterTypes).map(([name, value]) => ({
      name,
      value,
      color: `hsl(${Math.random() * 360}, 70%, 50%)`
    }));

    const monthlyData = disasters.reduce((acc, disaster) => {
      const month = new Date(disaster.timestamp).toLocaleDateString('en-US', { month: 'short' });
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });

    const timelineData = Object.entries(monthlyData).map(([month, count]) => ({
      month,
      count
    }));

    return {
      totalDisasters: disasters.length,
      disasterTypes: Object.keys(disasterTypes).length,
      mostCommonType: Object.entries(disasterTypes).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Unknown',
      recentDisasters: disasters.filter(d => {
        const daysAgo = (Date.now() - new Date(d.timestamp).getTime()) / (1000 * 60 * 60 * 24);
        return daysAgo <= 7;
      }).length,
      typeData,
      timelineData
    };
  };

  const calculatedStats = calculateStats();

  if (loading && !calculatedStats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <GridLoader color="#3b82f6" size={30} />
          <p className="mt-4 text-gray-600">Loading statistics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error Loading Data</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Disaster Statistics</h1>
              <p className="text-gray-600 mt-1">Real-time insights and analytics</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Auto-refresh</span>
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    autoRefresh ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      autoRefresh ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <button
                onClick={() => fetchDisasterStats()}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Refresh Data
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {calculatedStats ? (
          <>
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                title="Total Disasters"
                value={calculatedStats.totalDisasters}
                icon="⚠️"
                color="red"
                trend="Real-time data"
              />
              <StatCard
                title="Disaster Types"
                value={calculatedStats.disasterTypes}
                icon="📊"
                color="blue"
                trend="Categories tracked"
              />
              <StatCard
                title="Most Common"
                value={calculatedStats.mostCommonType}
                icon="🔥"
                color="orange"
                trend="Frequent type"
              />
              <StatCard
                title="Recent (7 days)"
                value={calculatedStats.recentDisasters}
                icon="📅"
                color="green"
                trend="Latest events"
              />
        </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <TimelineChart data={calculatedStats.timelineData} />
              <SimplePieChart data={calculatedStats.typeData} />
            </div>

            {/* Recent Events */}
            <RecentEventsList disasters={disasters} />
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📊</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Data Available</h2>
            <p className="text-gray-600">Start the data collector to see statistics</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatisticsPage;