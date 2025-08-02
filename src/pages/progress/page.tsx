
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/feature/Layout';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import ProgressBar from '../../components/base/ProgressBar';

interface ChartData {
  label: string;
  value: number;
  color: string;
}

interface Reflection {
  id: number;
  date: string;
  content: string;
  mood: string;
}

export default function Progress() {
  const navigate = useNavigate();
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'quarter'>('week');
  const [showReflectionModal, setShowReflectionModal] = useState(false);
  const [reflectionContent, setReflectionContent] = useState('');
  const [reflections, setReflections] = useState<Reflection[]>([
    {
      id: 1,
      date: '2024-01-21',
      content: 'This week has been productive. I completed 85% of my planned tasks and made significant progress on my main goal. Need to work on time management for meetings.',
      mood: '😊'
    },
    {
      id: 2,
      date: '2024-01-14',
      content: 'Challenging week with some setbacks, but I learned valuable lessons. The new productivity techniques are starting to show results.',
      mood: '😤'
    }
  ]);

  // Mock data for charts
  const taskCompletionData: ChartData[] = [
    { label: 'Mon', value: 8, color: 'bg-blue-500' },
    { label: 'Tue', value: 12, color: 'bg-blue-500' },
    { label: 'Wed', value: 15, color: 'bg-green-500' },
    { label: 'Thu', value: 10, color: 'bg-blue-500' },
    { label: 'Fri', value: 14, color: 'bg-blue-500' },
    { label: 'Sat', value: 6, color: 'bg-yellow-500' },
    { label: 'Sun', value: 4, color: 'bg-yellow-500' }
  ];

  const goalAchievementData: ChartData[] = [
    { label: 'Launch Feature', value: 75, color: 'bg-green-500' },
    { label: 'Certification', value: 40, color: 'bg-yellow-500' },
    { label: 'Work-Life Balance', value: 60, color: 'bg-blue-500' },
    { label: 'Networking', value: 30, color: 'bg-red-500' }
  ];

  const summaryStats = {
    tasksCompleted: 89,
    goalsAchieved: 3,
    averageProductivity: 87,
    streakDays: 12
  };

  const handleSaveReflection = () => {
    if (reflectionContent.trim()) {
      const newReflection: Reflection = {
        id: reflections.length + 1,
        date: new Date().toISOString().split('T')[0],
        content: reflectionContent.trim(),
        mood: '😊'
      };
      setReflections([newReflection, ...reflections]);
      setReflectionContent('');
      setShowReflectionModal(false);
    }
  };

  const exportProgress = () => {
    // Mock export functionality
    const data = {
      summary: summaryStats,
      taskCompletion: taskCompletionData,
      goalAchievement: goalAchievementData,
      reflections: reflections
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `progress-report-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareProgress = () => {
    const shareText = `My productivity progress: ${summaryStats.tasksCompleted} tasks completed, ${summaryStats.goalsAchieved} goals achieved, ${summaryStats.averageProductivity}% average productivity!`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Progress Report',
        text: shareText,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Progress summary copied to clipboard!');
    }
  };

  const maxTaskValue = Math.max(...taskCompletionData.map(d => d.value));

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 lg:mb-8 space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 flex items-center">
              <i className="ri-bar-chart-line text-green-600 mr-2 lg:mr-3"></i>
              Progress Analytics
            </h1>
            <p className="text-gray-600 mt-1 text-sm lg:text-base">Track your productivity journey and achievements</p>
          </div>
          <div className="flex space-x-2 lg:space-x-3">
            <Button variant="outline" onClick={exportProgress} size="sm">
              <i className="ri-download-line mr-1 lg:mr-2"></i>
              <span className="hidden sm:inline">Export</span>
            </Button>
            <Button variant="outline" onClick={shareProgress} size="sm">
              <i className="ri-share-line mr-1 lg:mr-2"></i>
              <span className="hidden sm:inline">Share</span>
            </Button>
            <Button onClick={() => setShowReflectionModal(true)} size="sm">
              <i className="ri-add-line mr-1 lg:mr-2"></i>
              <span className="hidden sm:inline">Reflect</span>
            </Button>
          </div>
        </div>

        {/* Time Frame Selector */}
        <Card className="mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
            <h2 className="text-lg font-semibold text-gray-900">Progress Overview</h2>
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {[
                { key: 'week', label: 'This Week' },
                { key: 'month', label: 'This Month' },
                { key: 'quarter', label: 'This Quarter' }
              ].map(timeframe => (
                <button
                  key={timeframe.key}
                  onClick={() => setSelectedTimeframe(timeframe.key as any)}
                  className={`px-3 lg:px-4 py-2 text-sm font-medium rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                    selectedTimeframe === timeframe.key
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {timeframe.label}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
          <Card className="text-center">
            <div className="w-10 lg:w-12 h-10 lg:h-12 flex items-center justify-center bg-blue-100 rounded-full mx-auto mb-3">
              <i className="ri-task-line text-blue-600 text-lg lg:text-xl"></i>
            </div>
            <h3 className="text-xl lg:text-2xl font-bold text-gray-900">{summaryStats.tasksCompleted}</h3>
            <p className="text-gray-600 text-sm">Tasks Completed</p>
          </Card>
          
          <Card className="text-center">
            <div className="w-10 lg:w-12 h-10 lg:h-12 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-3">
              <i className="ri-flag-line text-green-600 text-lg lg:text-xl"></i>
            </div>
            <h3 className="text-xl lg:text-2xl font-bold text-gray-900">{summaryStats.goalsAchieved}</h3>
            <p className="text-gray-600 text-sm">Goals Achieved</p>
          </Card>
          
          <Card className="text-center">
            <div className="w-10 lg:w-12 h-10 lg:h-12 flex items-center justify-center bg-purple-100 rounded-full mx-auto mb-3">
              <i className="ri-speed-line text-purple-600 text-lg lg:text-xl"></i>
            </div>
            <h3 className="text-xl lg:text-2xl font-bold text-gray-900">{summaryStats.averageProductivity}%</h3>
            <p className="text-gray-600 text-sm">Avg Productivity</p>
          </Card>
          
          <Card className="text-center">
            <div className="w-10 lg:w-12 h-10 lg:h-12 flex items-center justify-center bg-orange-100 rounded-full mx-auto mb-3">
              <i className="ri-fire-line text-orange-600 text-lg lg:text-xl"></i>
            </div>
            <h3 className="text-xl lg:text-2xl font-bold text-gray-900">{summaryStats.streakDays}</h3>
            <p className="text-gray-600 text-sm">Day Streak</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
          {/* Task Completion Chart */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <i className="ri-line-chart-line text-blue-600 mr-2"></i>
                Daily Task Completion
              </h3>
              <Button variant="outline" size="sm" onClick={() => navigate('/insights')}>
                <i className="ri-eye-line mr-1"></i>
                Analyze
              </Button>
            </div>
            
            <div className="space-y-3">
              {taskCompletionData.map(data => (
                <div key={data.label} className="flex items-center">
                  <div className="w-12 text-sm text-gray-600">{data.label}</div>
                  <div className="flex-1 mx-3">
                    <div className="bg-gray-200 rounded-full h-6">
                      <div
                        className={`h-6 rounded-full ${data.color} transition-all duration-300`}
                        style={{ width: `${(data.value / maxTaskValue) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="w-8 text-sm font-medium text-gray-900">{data.value}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Goal Achievement */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <i className="ri-flag-line text-green-600 mr-2"></i>
                Goal Progress
              </h3>
              <Button variant="outline" size="sm" onClick={() => navigate('/goals')}>
                <i className="ri-arrow-right-line mr-1"></i>
                View Goals
              </Button>
            </div>
            
            <div className="space-y-4">
              {goalAchievementData.map(data => (
                <div key={data.label}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-900">{data.label}</span>
                    <span className="text-sm text-gray-600">{data.value}%</span>
                  </div>
                  <ProgressBar 
                    progress={data.value} 
                    color={data.value >= 80 ? 'green' : data.value >= 60 ? 'blue' : data.value >= 40 ? 'yellow' : 'red'}
                  />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Reflection Section */}
        <Card>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 space-y-4 sm:space-y-0">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <i className="ri-chat-3-line text-purple-600 mr-2"></i>
              Weekly Reflections
            </h3>
            <Button onClick={() => setShowReflectionModal(true)}>
              <i className="ri-add-line mr-2"></i>
              Add Reflection
            </Button>
          </div>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {reflections.map(reflection => (
              <div key={reflection.id} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{reflection.mood}</span>
                    <span className="text-sm font-medium text-gray-900">
                      Week of {new Date(reflection.date).toLocaleDateString()}
                    </span>
                  </div>
                  <Button variant="outline" size="sm">
                    <i className="ri-edit-line mr-1"></i>
                    Edit
                  </Button>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{reflection.content}</p>
              </div>
            ))}
            
            {reflections.length === 0 && (
              <div className="text-center py-8">
                <i className="ri-chat-3-line text-gray-300 text-4xl mb-3"></i>
                <p className="text-gray-500 mb-4">No reflections yet. Start documenting your journey!</p>
                <Button onClick={() => setShowReflectionModal(true)}>
                  Write First Reflection
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Reflection Modal */}
        {showReflectionModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Weekly Reflection</h3>
                <button
                  onClick={() => setShowReflectionModal(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line"></i>
                </button>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How was your week? What challenges did you face?
                </label>
                <textarea
                  value={reflectionContent}
                  onChange={(e) => setReflectionContent(e.target.value)}
                  rows={6}
                  maxLength={500}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Reflect on your productivity, challenges, and achievements this week..."
                />
                <div className="text-xs text-gray-500 mt-1">{reflectionContent.length}/500 characters</div>
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowReflectionModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveReflection}
                  className="flex-1"
                  disabled={!reflectionContent.trim()}
                >
                  Save Reflection
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
