import { useState } from 'react';
import Layout from '../../components/feature/Layout';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import ProgressBar from '../../components/base/ProgressBar';

interface Insight {
  id: number;
  type: 'productivity' | 'mood' | 'time' | 'goals';
  title: string;
  description: string;
  actionable: boolean;
  impact: 'high' | 'medium' | 'low';
}

interface ActionableStep {
  id: number;
  title: string;
  description: string;
  category: string;
  completed: boolean;
  estimatedTime: string;
}

export default function Insights() {
  const [selectedInsightType, setSelectedInsightType] = useState<'all' | 'productivity' | 'mood' | 'time' | 'goals'>('all');
  const [actionableSteps, setActionableSteps] = useState<ActionableStep[]>([
    {
      id: 1,
      title: 'Schedule focus blocks',
      description: 'Block 2-hour periods in your calendar for deep work during your peak hours (9-11 AM)',
      category: 'Time Management',
      completed: false,
      estimatedTime: '15 min'
    },
    {
      id: 2,
      title: 'Implement task batching',
      description: 'Group similar tasks together to reduce context switching and increase efficiency',
      category: 'Productivity',
      completed: true,
      estimatedTime: '30 min'
    },
    {
      id: 3,
      title: 'Create a morning routine',
      description: 'Establish a consistent morning routine to start your day with positive energy',
      category: 'Wellness',
      completed: false,
      estimatedTime: '45 min'
    },
    {
      id: 4,
      title: 'Use the 2-minute rule',
      description: 'If a task takes less than 2 minutes, do it immediately instead of adding it to your list',
      category: 'Productivity',
      completed: false,
      estimatedTime: '5 min'
    },
    {
      id: 5,
      title: 'Take regular breaks',
      description: 'Schedule 5-minute breaks every 25 minutes to maintain focus and prevent burnout',
      category: 'Wellness',
      completed: false,
      estimatedTime: '10 min'
    }
  ]);

  const insights: Insight[] = [
    {
      id: 1,
      type: 'productivity',
      title: 'Peak Productivity Hours',
      description: 'You are most productive between 9-11 AM, completing 40% more tasks during this window',
      actionable: true,
      impact: 'high'
    },
    {
      id: 2,
      type: 'mood',
      title: 'Mood-Performance Correlation',
      description: 'Your motivation levels are 65% higher on days when you log a positive mood in the morning',
      actionable: true,
      impact: 'medium'
    },
    {
      id: 3,
      type: 'time',
      title: 'Task Duration Patterns',
      description: 'You tend to underestimate task duration by 35%. Consider adding buffer time to your estimates',
      actionable: true,
      impact: 'high'
    },
    {
      id: 4,
      type: 'goals',
      title: 'Goal Achievement Rate',
      description: 'Your goal completion rate has improved by 25% over the last month. Great progress!',
      actionable: false,
      impact: 'medium'
    },
    {
      id: 5,
      type: 'productivity',
      title: 'Context Switching Impact',
      description: 'You lose an average of 12 minutes of focus when switching between different types of tasks',
      actionable: true,
      impact: 'high'
    },
    {
      id: 6,
      type: 'time',
      title: 'Weekly Pattern Analysis',
      description: 'Wednesdays show the highest task completion rates, while Mondays have the lowest',
      actionable: true,
      impact: 'medium'
    }
  ];

  const filteredInsights = insights.filter(insight => 
    selectedInsightType === 'all' || insight.type === selectedInsightType
  );

  const toggleActionStep = (stepId: number) => {
    setActionableSteps(steps => 
      steps.map(step => 
        step.id === stepId ? { ...step, completed: !step.completed } : step
      )
    );
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'productivity': return 'ri-rocket-line';
      case 'mood': return 'ri-emotion-line';
      case 'time': return 'ri-time-line';
      case 'goals': return 'ri-flag-line';
      default: return 'ri-lightbulb-line';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const completedSteps = actionableSteps.filter(step => step.completed).length;
  const totalSteps = actionableSteps.length;
  const progressPercentage = (completedSteps / totalSteps) * 100;

  const exportInsights = () => {
    // Export insights logic
    alert('Insights exported successfully!');
  };

  const shareInsights = () => {
    // Share insights logic
    alert('Insights shared successfully!');
  };

  const getPersonalizedTips = () => {
    // Get personalized tips logic
    alert('New personalized tips generated based on your recent activity!');
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <i className="ri-brain-line text-purple-600 mr-3"></i>
              Personal Insights
            </h1>
            <p className="text-gray-600 mt-1">Discover patterns and optimize your productivity</p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={exportInsights}>
              <i className="ri-download-line mr-2"></i>
              Export
            </Button>
            <Button variant="outline" onClick={shareInsights}>
              <i className="ri-share-line mr-2"></i>
              Share
            </Button>
            <Button onClick={getPersonalizedTips}>
              <i className="ri-magic-line mr-2"></i>
              Get Tips
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center">
            <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-full mx-auto mb-3">
              <i className="ri-eye-line text-blue-600 text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{insights.length}</h3>
            <p className="text-gray-600 text-sm">Total Insights</p>
          </Card>
          
          <Card className="text-center">
            <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-3">
              <i className="ri-checkbox-line text-green-600 text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{completedSteps}</h3>
            <p className="text-gray-600 text-sm">Actions Taken</p>
          </Card>
          
          <Card className="text-center">
            <div className="w-12 h-12 flex items-center justify-center bg-purple-100 rounded-full mx-auto mb-3">
              <i className="ri-trending-up-line text-purple-600 text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">87%</h3>
            <p className="text-gray-600 text-sm">Productivity Score</p>
          </Card>
          
          <Card className="text-center">
            <div className="w-12 h-12 flex items-center justify-center bg-orange-100 rounded-full mx-auto mb-3">
              <i className="ri-fire-line text-orange-600 text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">12</h3>
            <p className="text-gray-600 text-sm">Day Streak</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Personal Insights */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Your Insights</h2>
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                  {[
                    { key: 'all', label: 'All', icon: 'ri-apps-line' },
                    { key: 'productivity', label: 'Productivity', icon: 'ri-rocket-line' },
                    { key: 'mood', label: 'Mood', icon: 'ri-emotion-line' },
                    { key: 'time', label: 'Time', icon: 'ri-time-line' },
                    { key: 'goals', label: 'Goals', icon: 'ri-flag-line' }
                  ].map(type => (
                    <button
                      key={type.key}
                      onClick={() => setSelectedInsightType(type.key as any)}
                      className={`px-3 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors flex items-center ${
                        selectedInsightType === type.key
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <i className={`${type.icon} mr-1`}></i>
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            <div className="space-y-4">
              {filteredInsights.map(insight => (
                <Card key={insight.id} className="hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-lg mr-3">
                        <i className={`${getInsightIcon(insight.type)} text-blue-600`}></i>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{insight.title}</h3>
                        <span className="text-xs text-gray-500 capitalize">{insight.type} Insight</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getImpactColor(insight.impact)}`}>
                        {insight.impact.toUpperCase()} IMPACT
                      </span>
                      {insight.actionable && (
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          ACTIONABLE
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{insight.description}</p>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <i className="ri-bookmark-line mr-1"></i>
                      Save
                    </Button>
                    <Button variant="outline" size="sm">
                      <i className="ri-share-line mr-1"></i>
                      Share
                    </Button>
                    {insight.actionable && (
                      <Button size="sm">
                        <i className="ri-play-line mr-1"></i>
                        Take Action
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Actionable Steps Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Actionable Steps</h3>
                <Button variant="outline" size="sm">
                  <i className="ri-refresh-line"></i>
                </Button>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Progress</span>
                  <span className="text-sm text-gray-600">{completedSteps}/{totalSteps}</span>
                </div>
                <ProgressBar progress={progressPercentage} color="green" />
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {actionableSteps.map(step => (
                  <div key={step.id} className={`p-3 border rounded-lg ${step.completed ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'}`}>
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        checked={step.completed}
                        onChange={() => toggleActionStep(step.id)}
                        className="w-4 h-4 text-green-600 rounded cursor-pointer mt-1"
                      />
                      <div className="flex-1">
                        <h4 className={`font-medium text-sm ${step.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                          {step.title}
                        </h4>
                        <p className={`text-xs mt-1 ${step.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                          {step.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                            {step.category}
                          </span>
                          <span className="text-xs text-gray-500">
                            <i className="ri-time-line mr-1"></i>
                            {step.estimatedTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <Button className="w-full" size="sm">
                  <i className="ri-add-line mr-2"></i>
                  Get More Suggestions
                </Button>
              </div>
            </Card>

            {/* Interactive Analysis */}
            <Card className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <i className="ri-pie-chart-line text-green-600 mr-2"></i>
                Quick Analysis
              </h3>
              
              <div className="space-y-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <h4 className="font-medium text-blue-900 text-sm mb-1">Best Day This Week</h4>
                  <p className="text-blue-700 text-xs">Wednesday: 15 tasks completed</p>
                </div>
                
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <h4 className="font-medium text-yellow-900 text-sm mb-1">Improvement Opportunity</h4>
                  <p className="text-yellow-700 text-xs">Monday mornings need more structure</p>
                </div>
                
                <div className="bg-green-50 p-3 rounded-lg">
                  <h4 className="font-medium text-green-900 text-sm mb-1">Success Pattern</h4>
                  <p className="text-green-700 text-xs">Goals achieved faster when broken into subtasks</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <Button variant="outline" size="sm" className="w-full">
                  <i className="ri-bar-chart-line mr-2"></i>
                  View Detailed Analytics
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}