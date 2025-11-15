import React from 'react';

const Analytics = ({ stats, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Feedbacks',
      value: stats.total || 0,
      icon: '📊',
      color: 'bg-blue-500'
    },
    {
      title: 'Average Rating',
      value: stats.averageRating ? stats.averageRating.toFixed(2) : '0.00',
      icon: '⭐',
      color: 'bg-yellow-500'
    },
    {
      title: 'Positive Feedbacks',
      value: stats.positiveCount || 0,
      icon: '👍',
      color: 'bg-green-500',
      description: 'Rating ≥ 4'
    },
    {
      title: 'Negative Feedbacks',
      value: stats.negativeCount || 0,
      icon: '👎',
      color: 'bg-red-500',
      description: 'Rating < 3'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {statCards.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
              <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              {stat.description && (
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              )}
            </div>
            <div className={`${stat.color} rounded-full p-3 text-2xl`}>
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Analytics;

