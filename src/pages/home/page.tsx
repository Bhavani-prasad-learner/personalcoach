
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/feature/Layout';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';
import ProgressBar from '../../components/base/ProgressBar';

interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}

interface Goal {
  id: number;
  title: string;
  progress: number;
  dueDate: string;
}

interface ChatMessage {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface Habit {
  id: number;
  title: string;
  category: string;
  completed: boolean;
  streak: number;
}

export default function Home() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [focusTime, setFocusTime] = useState(25 * 60);
  const [isTimerActive, setIsTimerActive] = useState(false);

  // AI Assistant States
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "Hi Sarah! I'm your AI productivity coach. How can I help you achieve your goals today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Review quarterly goals', completed: false, priority: 'high' },
    { id: 2, title: 'Complete project proposal', completed: true, priority: 'high' },
    { id: 3, title: 'Schedule team meeting', completed: false, priority: 'medium' },
    { id: 4, title: 'Update portfolio website', completed: false, priority: 'low' },
    { id: 5, title: 'Read productivity book chapter', completed: false, priority: 'medium' }
  ]);

  const [goals] = useState<Goal[]>([
    { id: 1, title: 'Launch new product feature', progress: 75, dueDate: '2024-02-15' },
    { id: 2, title: 'Complete certification course', progress: 40, dueDate: '2024-03-01' },
    { id: 3, title: 'Improve work-life balance', progress: 60, dueDate: '2024-02-28' },
    { id: 4, title: 'Build professional network', progress: 30, dueDate: '2024-04-15' }
  ]);

  const [habits] = useState<Habit[]>([
    { id: 1, title: 'Morning meditation', category: 'Wellness', completed: true, streak: 7 },
    { id: 2, title: 'Read for 30 min', category: 'Learning', completed: false, streak: 3 },
    { id: 3, title: 'Exercise', category: 'Health', completed: true, streak: 12 },
    { id: 4, title: 'Journal writing', category: 'Personal', completed: false, streak: 5 }
  ]);

  const moods = [
    { emoji: '😊', label: 'Happy', value: 'happy' },
    { emoji: '😌', label: 'Calm', value: 'calm' },
    { emoji: '😤', label: 'Motivated', value: 'motivated' },
    { emoji: '😓', label: 'Stressed', value: 'stressed' },
    { emoji: '😴', label: 'Tired', value: 'tired' }
  ];

  const motivationalQuotes = [
    "The way to get started is to quit talking and begin doing. - Walt Disney",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
    "The future depends on what you do today. - Mahatma Gandhi",
    "Productivity is never an accident. It is always the result of intelligent planning. - Paul J. Meyer"
  ];

  const [dailyQuote] = useState(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);

  // AI Assistant Functions
  const handleVoiceToggle = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsListening(!isListening);
      if (!isListening) {
        // Simulate voice recognition
        setTimeout(() => {
          setIsListening(false);
          setChatInput('Help me prioritize my tasks for today');
        }, 2000);
      }
    } else {
      alert('Voice recognition is not supported in your browser. Please type your message instead.');
    }
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      text: chatInput,
      isUser: true,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Based on your current tasks, I recommend focusing on your high-priority items first. Let's tackle 'Review quarterly goals' and then move to the team meeting.",
        "I see you have some great goals in progress! Would you like me to suggest some strategies to boost your productivity today?",
        "Your mood tracking shows you're motivated today - perfect time to work on challenging tasks. Shall we set up a focused work session?",
        "I notice you haven't completed your focus timer today. A 25-minute session could help you power through your priority tasks.",
        "Great question! Let me analyze your progress patterns and suggest the most effective approach for your current workload."
      ];

      const aiResponse: ChatMessage = {
        id: Date.now() + 1,
        text: responses[Math.floor(Math.random() * responses.length)],
        isUser: false,
        timestamp: new Date()
      };

      setChatMessages(prev => [...prev, aiResponse]);
    }, 1000);

    setChatInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerActive && focusTime > 0) {
      interval = setInterval(() => {
        setFocusTime(time => time - 1);
      }, 1000);
    } else if (focusTime === 0) {
      setIsTimerActive(false);
      setFocusTime(25 * 60);
      alert('Focus session completed! Great job!');
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerActive, focusTime]);

  const toggleTask = (taskId: number) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;

  const getNudgeMessage = () => {
    const hour = currentTime.getHours();
    if (hour < 9) return "Good morning! Ready to tackle your goals today?";
    if (hour < 12) return "Great start! Keep the momentum going.";
    if (hour < 14) return "Time for a quick break and some deep breathing.";
    if (hour < 17) return "Afternoon energy boost! You're doing great.";
    return "Winding down? Reflect on today's achievements.";
  };

  const todaysTasks = tasks.filter(task => !task.completed).slice(0, 5);

  const handleTakeAction = () => {
    const hour = currentTime.getHours();
    if (hour < 9) {
      navigate('/goals');
    } else if (hour < 12) {
      setIsTimerActive(true);
    } else if (hour < 14) {
      alert('Taking a 5-minute break is important for maintaining focus!');
    } else if (hour < 17) {
      navigate('/tasks');
    } else {
      navigate('/progress');
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header with AI Assistant */}
        <div className="relative mb-8">
          {/* Hero Section */}
          <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            
            {/* AI Assistant Interface */}
            <div className="absolute top-6 right-6 z-20">
              <div className="flex items-center space-x-3">
                {/* AI Chat Panel */}
                {isAssistantOpen && (
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 w-80 mr-4">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-4 text-white rounded-t-2xl">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                            <i className="ri-robot-line text-lg"></i>
                          </div>
                          <div>
                            <h3 className="font-semibold">AI Productivity Coach</h3>
                            <p className="text-xs opacity-90">Always here to help</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setIsAssistantOpen(false)}
                          className="w-6 h-6 flex items-center justify-center hover:bg-white/20 rounded cursor-pointer"
                        >
                          <i className="ri-close-line"></i>
                        </button>
                      </div>
                    </div>

                    {/* Messages */}
                    <div className="h-64 overflow-y-auto p-4 space-y-3">
                      {chatMessages.map((message) => (
                        <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-xs px-3 py-2 rounded-2xl text-sm ${
                            message.isUser
                              ? 'bg-purple-600 text-white rounded-br-md'
                              : 'bg-gray-100 text-gray-800 rounded-bl-md'
                          }`}>
                            {message.text}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-gray-200">
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyPress={handleKeyPress}
                          placeholder={isListening ? "Listening..." : "Ask me anything..."}
                          disabled={isListening}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800"
                        />
                        <button
                          onClick={handleSendMessage}
                          disabled={!chatInput.trim() || isListening}
                          className="w-8 h-8 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 rounded-full flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <i className="ri-send-plane-fill text-white text-sm"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* AI Assistant Toggle */}
                <button
                  onClick={() => setIsAssistantOpen(!isAssistantOpen)}
                  className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 cursor-pointer"
                >
                  <i className={`ri-robot-line text-white text-xl ${isAssistantOpen ? 'animate-pulse' : ''}`}></i>
                </button>

                {/* Voice Control */}
                <button
                  onClick={handleVoiceToggle}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                    isListening
                      ? 'bg-red-500 animate-pulse'
                      : 'bg-white/20 backdrop-blur-sm hover:bg-white/30'
                  }`}
                >
                  <i className={`${isListening ? 'ri-mic-fill' : 'ri-mic-line'} text-white text-xl`}></i>
                </button>
              </div>
            </div>

            <div className="relative z-10">
              <div className="max-w-2xl">
                <h1 className="text-4xl font-bold mb-4">
                  Personal Productivity Coach
                </h1>
                <p className="text-lg mb-6 opacity-90">
                  Transform your daily routine with AI-powered insights and personalized coaching
                </p>
                <Button onClick={() => navigate('/goals')} className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm">
                  <i className="ri-rocket-line mr-2"></i>
                  Start Your Journey
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Primary Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Mood Tracker Card */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center">
                  <div className="w-8 h-8 flex items-center justify-center bg-green-100 rounded-lg mr-3">
                    <i className="ri-emotion-line text-green-600"></i>
                  </div>
                  Mood Tracker
                </h2>
                <span className="text-sm text-gray-500">How are you feeling today?</span>
              </div>
              <div className="grid grid-cols-5 gap-3 mb-4">
                {moods.map(mood => (
                  <button
                    key={mood.value}
                    onClick={() => setSelectedMood(mood.value)}
                    className={`p-4 rounded-xl text-center cursor-pointer transition-all ${
                      selectedMood === mood.value
                        ? 'bg-green-100 border-2 border-green-500 scale-105'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div className="text-2xl mb-2">{mood.emoji}</div>
                    <div className="text-xs font-medium text-gray-600">{mood.label}</div>
                  </button>
                ))}
              </div>
              {selectedMood && (
                <div className="text-center text-sm text-gray-600 bg-green-50 p-3 rounded-lg">
                  Great! Your mood has been logged for today.
                </div>
              )}
            </Card>

            {/* Habit Tracker Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <div className="w-8 h-8 flex items-center justify-center bg-blue-100 rounded-lg mr-3">
                  <i className="ri-heart-pulse-line text-blue-600"></i>
                </div>
                Habit Tracker
              </h2>
              <div className="space-y-3">
                {habits.map(habit => (
                  <div key={habit.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={habit.completed}
                        className="w-5 h-5 text-blue-600 rounded cursor-pointer"
                        readOnly
                      />
                      <div>
                        <h3 className={`font-medium ${habit.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                          {habit.title}
                        </h3>
                        <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                          {habit.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-right">
                        <div className="text-sm font-bold text-orange-600">{habit.streak}</div>
                        <div className="text-xs text-gray-500">day streak</div>
                      </div>
                      <i className="ri-fire-fill text-orange-500"></i>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4" onClick={() => navigate('/tasks')}>
                Manage Habits
              </Button>
            </Card>

            {/* My Goals Overview */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center">
                  <div className="w-8 h-8 flex items-center justify-center bg-purple-100 rounded-lg mr-3">
                    <i className="ri-flag-line text-purple-600"></i>
                  </div>
                  My Goals Overview
                </h2>
                <Button variant="outline" onClick={() => navigate('/goals')}>
                  View All Goals
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {goals.map(goal => (
                  <div key={goal.id} className="bg-gray-50 p-4 rounded-xl">
                    <h3 className="font-medium text-gray-900 mb-3 line-clamp-1">{goal.title}</h3>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{goal.progress}% complete</span>
                      <span className="text-xs text-gray-500">Due: {new Date(goal.dueDate).toLocaleDateString()}</span>
                    </div>
                    <ProgressBar progress={goal.progress} className="mb-3" color="green" />
                    <Button size="sm" variant="outline" className="w-full">
                      <i className="ri-arrow-right-line mr-1"></i>
                      View Details
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Calendar Integration */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <div className="w-6 h-6 flex items-center justify-center bg-indigo-100 rounded-lg mr-2">
                  <i className="ri-calendar-line text-indigo-600 text-sm"></i>
                </div>
                Calendar Integration
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <div className="font-medium text-blue-900 text-sm">Team Meeting</div>
                  <div className="text-blue-700 text-xs">2:00 PM - 3:00 PM</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <div className="font-medium text-green-900 text-sm">Project Review</div>
                  <div className="text-green-700 text-xs">4:00 PM - 5:00 PM</div>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                  <div className="font-medium text-orange-900 text-sm">Client Call</div>
                  <div className="text-orange-700 text-xs">Tomorrow 10:00 AM</div>
                </div>
              </div>
              <Button size="sm" variant="outline" className="w-full mt-4">
                <i className="ri-add-line mr-1"></i>
                Add Event
              </Button>
            </Card>

            {/* Focus Timer */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <div className="w-6 h-6 flex items-center justify-center bg-red-100 rounded-lg mr-2">
                  <i className="ri-timer-line text-red-600 text-sm"></i>
                </div>
                Focus Timer
              </h3>
              <div className="text-center">
                <div className="text-4xl font-mono font-bold text-gray-900 mb-4">
                  {formatTime(focusTime)}
                </div>
                <div className="flex justify-center space-x-2 mb-4">
                  <Button
                    variant={isTimerActive ? 'outline' : 'primary'}
                    onClick={() => setIsTimerActive(!isTimerActive)}
                    size="sm"
                  >
                    <i className={`${isTimerActive ? 'ri-pause-line' : 'ri-play-line'} mr-1`}></i>
                    {isTimerActive ? 'Pause' : 'Start'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsTimerActive(false);
                      setFocusTime(25 * 60);
                    }}
                    size="sm"
                  >
                    <i className="ri-refresh-line mr-1"></i>
                    Reset
                  </Button>
                </div>
                <p className="text-xs text-gray-600">
                  {isTimerActive ? 'Stay focused! You\'re doing great.' : 'Ready for a productive session?'}
                </p>
              </div>
            </Card>

            {/* Personal Nudge */}
            <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <div className="flex items-start">
                <div className="w-10 h-10 flex items-center justify-center bg-purple-600 rounded-full mr-3 flex-shrink-0">
                  <i className="ri-lightbulb-line text-white text-lg"></i>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-purple-900 mb-2">Personal Nudge</h3>
                  <p className="text-sm text-purple-700 mb-4">{getNudgeMessage()}</p>
                  <Button size="sm" onClick={handleTakeAction} className="bg-purple-600 hover:bg-purple-700">
                    Take Action
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
