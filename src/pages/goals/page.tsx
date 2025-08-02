
import { useState } from 'react';
import Layout from '../../components/feature/Layout';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import ProgressBar from '../../components/base/ProgressBar';

interface Goal {
  id: number;
  title: string;
  description: string;
  progress: number;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
}

interface NewGoal {
  title: string;
  description: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
}

export default function Goals() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: 1,
      title: 'Launch new product feature',
      description: 'Complete development and testing of the new user dashboard feature',
      progress: 75,
      dueDate: '2024-02-15',
      priority: 'high',
      category: 'Work'
    },
    {
      id: 2,
      title: 'Complete certification course',
      description: 'Finish the advanced project management certification program',
      progress: 40,
      dueDate: '2024-03-01',
      priority: 'medium',
      category: 'Learning'
    },
    {
      id: 3,
      title: 'Improve work-life balance',
      description: 'Establish better boundaries and maintain consistent exercise routine',
      progress: 60,
      dueDate: '2024-02-28',
      priority: 'high',
      category: 'Personal'
    },
    {
      id: 4,
      title: 'Build professional network',
      description: 'Attend industry events and connect with 50 new professionals',
      progress: 30,
      dueDate: '2024-04-15',
      priority: 'medium',
      category: 'Networking'
    },
    {
      id: 5,
      title: 'Learn new programming language',
      description: 'Master Python programming for data analysis projects',
      progress: 85,
      dueDate: '2024-01-30',
      priority: 'low',
      category: 'Learning'
    },
    {
      id: 6,
      title: 'Organize home office',
      description: 'Create an efficient and inspiring workspace at home',
      progress: 20,
      dueDate: '2024-02-10',
      priority: 'low',
      category: 'Personal'
    }
  ]);

  const [newGoal, setNewGoal] = useState<NewGoal>({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    category: ''
  });

  const filteredGoals = goals.filter(goal =>
    goal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    goal.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    goal.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSaveGoal = () => {
    if (newGoal.title && newGoal.description) {
      const goal: Goal = {
        id: goals.length + 1,
        ...newGoal,
        progress: 0
      };
      setGoals([...goals, goal]);
      setNewGoal({
        title: '',
        description: '',
        dueDate: '',
        priority: 'medium',
        category: ''
      });
      setShowModal(false);
    }
  };

  const deleteGoal = (goalId: number) => {
    setGoals(goals.filter(goal => goal.id !== goalId));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getProgressColor = (progress: number): 'blue' | 'green' | 'yellow' | 'red' => {
    if (progress >= 80) return 'green';
    if (progress >= 60) return 'blue';
    if (progress >= 40) return 'yellow';
    return 'red';
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <i className="ri-flag-line text-purple-600 mr-3"></i>
              My Goals
            </h1>
            <p className="text-gray-600 mt-1">Track your progress and achieve your dreams</p>
          </div>
          <Button onClick={() => setShowModal(true)}>
            <i className="ri-add-line mr-2"></i>
            New Goal
          </Button>
        </div>

        {/* Search Bar */}
        <Card className="mb-6">
          <div className="relative">
            <i className="ri-search-line absolute left-3 top-3 text-gray-400"></i>
            <input
              type="text"
              placeholder="Search goals by title, description, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </Card>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGoals.map(goal => (
            <Card key={goal.id} className="hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(goal.priority)}`}>
                  {goal.priority.toUpperCase()}
                </span>
                <div className="flex space-x-2">
                  <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-600 cursor-pointer">
                    <i className="ri-edit-line"></i>
                  </button>
                  <button 
                    onClick={() => deleteGoal(goal.id)}
                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-600 cursor-pointer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">{goal.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{goal.description}</p>

              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Progress</span>
                  <span className="text-sm text-gray-600">{goal.progress}%</span>
                </div>
                <ProgressBar progress={goal.progress} color={getProgressColor(goal.progress)} />
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <span className="flex items-center">
                  <i className="ri-calendar-line mr-1"></i>
                  {new Date(goal.dueDate).toLocaleDateString()}
                </span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                  {goal.category}
                </span>
              </div>

              <Button variant="outline" size="sm" className="w-full">
                <i className="ri-add-line mr-2"></i>
                Add Subtasks
              </Button>
            </Card>
          ))}
        </div>

        {filteredGoals.length === 0 && (
          <div className="text-center py-12">
            <i className="ri-search-line text-gray-300 text-6xl mb-4"></i>
            <h3 className="text-xl font-medium text-gray-500 mb-2">No goals found</h3>
            <p className="text-gray-400 mb-4">Try adjusting your search terms or create a new goal</p>
            <Button onClick={() => setShowModal(true)}>
              Create Your First Goal
            </Button>
          </div>
        )}

        {/* Goal Creation Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Create New Goal</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line"></i>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Goal Title</label>
                  <input
                    type="text"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your goal title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={newGoal.description}
                    onChange={(e) => setNewGoal({...newGoal, description: e.target.value})}
                    rows={3}
                    maxLength={500}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Describe your goal in detail..."
                  />
                  <div className="text-xs text-gray-500 mt-1">{newGoal.description.length}/500 characters</div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                  <input
                    type="date"
                    value={newGoal.dueDate}
                    onChange={(e) => setNewGoal({...newGoal, dueDate: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority Level</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['high', 'medium', 'low'] as const).map(priority => (
                      <button
                        key={priority}
                        type="button"
                        onClick={() => setNewGoal({...newGoal, priority})}
                        className={`px-3 py-2 text-sm font-medium rounded-lg cursor-pointer ${
                          newGoal.priority === priority
                            ? getPriorityColor(priority)
                            : 'text-gray-600 bg-gray-100 hover:bg-gray-200'
                        }`}
                      >
                        {priority.charAt(0).toUpperCase() + priority.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={newGoal.category}
                    onChange={(e) => setNewGoal({...newGoal, category: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Work, Personal, Learning"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveGoal}
                  className="flex-1"
                  disabled={!newGoal.title || !newGoal.description}
                >
                  Save Goal
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
