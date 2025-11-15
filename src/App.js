import React, { useState, useEffect } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackTable from './components/FeedbackTable';
import Analytics from './components/Analytics';
import { getAllFeedbacks, getStats } from './services/api';

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    averageRating: 0,
    positiveCount: 0,
    negativeCount: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFeedbacks = async () => {
    try {
      setIsLoading(true);
      const data = await getAllFeedbacks();
      setFeedbacks(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching feedbacks:', err);
      setError('Failed to load feedbacks. Please refresh the page.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const handleFeedbackSubmitted = () => {
    fetchFeedbacks();
    fetchStats();
  };

  useEffect(() => {
    fetchFeedbacks();
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Feedback Management Dashboard
          </h1>
          <p className="text-gray-600">
            Submit and manage feedback with real-time analytics
          </p>
        </header>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <Analytics stats={stats} isLoading={isLoading} />

        <FeedbackForm onFeedbackSubmitted={handleFeedbackSubmitted} />

        <FeedbackTable feedbacks={feedbacks} isLoading={isLoading} />
      </div>
    </div>
  );
}

export default App;

