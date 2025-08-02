
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/feature/Layout';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';

interface Task {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  goalId?: number;
  category: string;
}

interface NewTask {
  title: string;
  description: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  goalId?: number;
  category: string;
}

export default function Tasks() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'completed' | 'overdue'>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: 'Review quarterly goals',
      description: 'Analyze Q1 progress and set Q2 objectives',
      dueDate: '2024-01-25',
      priority: 'high',
      completed: false,
      goalId: 1,
      category: 'Work'
    },
    {
      id: 2,
      title: 'Complete project proposal',
      description: 'Finalize the new feature development proposal',
      dueDate: '2024-01-20',
      priority: 'high',
      completed: true,
      goalId: 1,
      category: 'Work'
    },
    {
      id: 3,
      title: 'Schedule team meeting',
      description: 'Organize weekly team sync for project updates',
      dueDate: '2024-01-28',
      priority: 'medium',
      completed: false,
      category: 'Work'
    },
    {
      id: 4,
      title: 'Update portfolio website',
      description: 'Add recent projects and update design',
      dueDate: '2024-02-05',
      priority: 'low',
      completed: false,
      category: 'Personal'
    },
    {
      id: 5,
      title: 'Read productivity book chapter',
      description: 'Chapter 5: Time Management Strategies',
      dueDate: '2024-01-22',
      priority: 'medium',
      completed: false,
      goalId: 2,
      category: 'Learning'
    },
    {
      id: 6,
      title: 'Prepare presentation slides',
      description: 'Create slides for the upcoming client meeting',
      dueDate: '2024-01-15',
      priority: 'high',
      completed: false,
      category: 'Work'
    }
  ]);

  const [newTask, setNewTask] = useState<NewTask>({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    category: ''
  });

  const goals = [
    { id: 1, title: 'Launch new product feature' },
    { id: 2, title: 'Complete certification course' },
    { id: 3, title: 'Improve work-life balance' }
  ];

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'completed':
        return task.completed;
      case 'overdue':
        return !task.completed && isOverdue(task.dueDate);
      default:
        return true;
    }
  });

  const toggleTask = (taskId: number) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId: number) => {
    if (confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(task => task.id !== taskId));
    }
  };

  const editTask = (task: Task) => {
    setEditingTask(task);
    setNewTask({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      priority: task.priority,
      goalId: task.goalId,
      category: task.category
    });
    setShowModal(true);
  };

  const handleSaveTask = () => {
    if (newTask.title && newTask.description) {
      if (editingTask) {
        // Update existing task
        setTasks(tasks.map(task =>
          task.id === editingTask.id
            ? { ...task, ...newTask }
            : task
        ));
      } else {
        // Create new task
        const task: Task = {
          id: Math.max(...tasks.map(t => t.id), 0) + 1,
          ...newTask,
          completed: false
        };
        setTasks([...tasks, task]);
      }
      
      setNewTask({
        title: '',
        description: '',
        dueDate: '',
        priority: 'medium',
        category: ''
      });
      setEditingTask(null);
      setShowModal(false);
    }
  };

  const setReminder = (task: Task) => {
    alert(`Reminder set for "${task.title}" on ${new Date(task.dueDate).toLocaleDateString()}`);
  };

  const shareTask = (task: Task) => {
    if (navigator.share) {
      navigator.share({
        title: task.title,
        text: task.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(`${task.title}: ${task.description}`);
      alert('Task details copied to clipboard!');
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTasksCount = (filterType: string) => {
    switch (filterType) {
      case 'completed':
        return tasks.filter(task => task.completed).length;
      case 'overdue':
        return tasks.filter(task => !task.completed && isOverdue(task.dueDate)).length;
      default:
        return tasks.length;
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 lg:mb-8 space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 flex items-center">
              <i className="ri-task-line text-blue-600 mr-2 lg:mr-3"></i>
              My Tasks
            </h1>
            <p className="text-gray-600 mt-1 text-sm lg:text-base">Manage your daily activities and stay organized</p>
          </div>
          <Button onClick={() => {
            setEditingTask(null);
            setNewTask({
              title: '',
              description: '',
              dueDate: '',
              priority: 'medium',
              category: ''
            });
            setShowModal(true);
          }}>
            <i className="ri-add-line mr-2"></i>
            New Task
          </Button>
        </div>

        {/* Filter Buttons */}
        <Card className="mb-4 lg:mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <span className="text-sm font-medium text-gray-700">Filter:</span>
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'All Tasks' },
                { key: 'completed', label: 'Completed' },
                { key: 'overdue', label: 'Overdue' }
              ].map(filterOption => (
                <button
                  key={filterOption.key}
                  onClick={() => setFilter(filterOption.key as any)}
                  className={`px-3 lg:px-4 py-2 text-sm font-medium rounded-full cursor-pointer transition-colors whitespace-nowrap ${
                    filter === filterOption.key
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {filterOption.label} ({getTasksCount(filterOption.key)})
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.map(task => (
            <Card key={task.id} className={`hover:shadow-lg transition-shadow ${task.completed ? 'bg-gray-50' : ''}`}>
              <div className="flex items-start space-x-3 lg:space-x-4">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="w-4 lg:w-5 h-4 lg:h-5 text-blue-600 rounded cursor-pointer mt-1 flex-shrink-0"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-2 space-y-2 lg:space-y-0">
                    <div className="flex-1">
                      <h3 className={`text-base lg:text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {task.title}
                      </h3>
                      <p className={`text-sm ${task.completed ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
                        {task.description}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
                        {task.priority.toUpperCase()}
                      </span>
                      <div className="flex space-x-1">
                        <button 
                          onClick={() => editTask(task)}
                          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-600 cursor-pointer"
                        >
                          <i className="ri-edit-line"></i>
                        </button>
                        <button 
                          onClick={() => deleteTask(task.id)}
                          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-600 cursor-pointer"
                        >
                          <i className="ri-delete-bin-line"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-3 lg:space-y-0">
                    <div className="flex flex-wrap items-center gap-2 lg:space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <i className="ri-calendar-line mr-1"></i>
                        {new Date(task.dueDate).toLocaleDateString()}
                        {isOverdue(task.dueDate) && !task.completed && (
                          <span className="ml-2 px-2 py-1 text-xs font-medium bg-red-100 text-red-600 rounded-full">
                            Overdue
                          </span>
                        )}
                      </span>
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                        {task.category}
                      </span>
                      {task.goalId && (
                        <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">
                          Goal: {goals.find(g => g.id === task.goalId)?.title}
                        </span>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" onClick={() => setReminder(task)}>
                        <i className="ri-time-line mr-1"></i>
                        <span className="hidden sm:inline">Set Reminder</span>
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => shareTask(task)}>
                        <i className="ri-share-line mr-1"></i>
                        <span className="hidden sm:inline">Share</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <i className="ri-task-line text-gray-300 text-6xl mb-4"></i>
            <h3 className="text-xl font-medium text-gray-500 mb-2">No tasks found</h3>
            <p className="text-gray-400 mb-4">
              {filter === 'completed' ? 'No completed tasks yet' : 
               filter === 'overdue' ? 'Great! No overdue tasks' : 
               'Create your first task to get started'}
            </p>
            <Button onClick={() => setShowModal(true)}>
              Create New Task
            </Button>
          </div>
        )}

        {/* Task Creation/Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">
                  {editingTask ? 'Edit Task' : 'Create New Task'}
                </h3>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setEditingTask(null);
                  }}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line"></i>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter task title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    rows={3}
                    maxLength={500}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Describe your task..."
                  />
                  <div className="text-xs text-gray-500 mt-1">{newTask.description.length}/500 characters</div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                  <input
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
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
                        onClick={() => setNewTask({...newTask, priority})}
                        className={`px-3 py-2 text-sm font-medium rounded-lg cursor-pointer ${
                          newTask.priority === priority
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Related Goal (Optional)</label>
                  <div className="relative">
                    <select
                      value={newTask.goalId || ''}
                      onChange={(e) => setNewTask({...newTask, goalId: e.target.value ? Number(e.target.value) : undefined})}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8 appearance-none cursor-pointer"
                    >
                      <option value="">Select a goal</option>
                      {goals.map(goal => (
                        <option key={goal.id} value={goal.id}>{goal.title}</option>
                      ))}
                    </select>
                    <i className="ri-arrow-down-s-line absolute right-2 top-2 text-gray-400 pointer-events-none"></i>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={newTask.category}
                    onChange={(e) => setNewTask({...newTask, category: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Work, Personal, Learning"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowModal(false);
                    setEditingTask(null);
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveTask}
                  className="flex-1"
                  disabled={!newTask.title || !newTask.description}
                >
                  {editingTask ? 'Update Task' : 'Save Task'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
