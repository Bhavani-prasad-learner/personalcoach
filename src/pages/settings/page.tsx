import { useState } from 'react';
import Layout from '../../components/feature/Layout';
import Card from '../../components/base/Card';
import Button from '../../components/base/Button';

interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  timezone: string;
  language: string;
}

interface AppPreferences {
  theme: 'light' | 'dark' | 'system';
  notifications: {
    email: boolean;
    push: boolean;
    taskReminders: boolean;
    goalDeadlines: boolean;
    weeklyReports: boolean;
  };
  workingHours: {
    start: string;
    end: string;
    workDays: string[];
  };
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'privacy' | 'help'>('profile');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    avatar: '',
    timezone: 'America/New_York',
    language: 'English'
  });

  const [preferences, setPreferences] = useState<AppPreferences>({
    theme: 'light',
    notifications: {
      email: true,
      push: true,
      taskReminders: true,
      goalDeadlines: true,
      weeklyReports: false
    },
    workingHours: {
      start: '09:00',
      end: '17:00',
      workDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    }
  });

  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const tabs = [
    { key: 'profile', label: 'Profile', icon: 'ri-user-line' },
    { key: 'preferences', label: 'Preferences', icon: 'ri-settings-line' },
    { key: 'privacy', label: 'Privacy', icon: 'ri-shield-line' },
    { key: 'help', label: 'Help & Support', icon: 'ri-question-line' }
  ];

  const themes = [
    { key: 'light', label: 'Light', icon: 'ri-sun-line' },
    { key: 'dark', label: 'Dark', icon: 'ri-moon-line' },
    { key: 'system', label: 'System', icon: 'ri-computer-line' }
  ];

  const timezones = [
    'America/New_York',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Berlin',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Australia/Sydney'
  ];

  const languages = [
    'English',
    'Spanish',
    'French',
    'German',
    'Chinese',
    'Japanese'
  ];

  const workDays = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
  ];

  const saveProfile = () => {
    // Save profile logic
    alert('Profile updated successfully!');
  };

  const savePreferences = () => {
    // Save preferences logic
    alert('Preferences updated successfully!');
  };

  const changePassword = () => {
    if (passwordData.new !== passwordData.confirm) {
      alert('New passwords do not match!');
      return;
    }
    // Change password logic
    setShowPasswordModal(false);
    setPasswordData({ current: '', new: '', confirm: '' });
    alert('Password changed successfully!');
  };

  const exportData = () => {
    // Export data logic
    alert('Data export initiated! You will receive an email when ready.');
  };

  const deleteAccount = () => {
    // Delete account logic
    setShowDeleteModal(false);
    alert('Account deletion request submitted. You will receive a confirmation email.');
  };

  const toggleWorkDay = (day: string) => {
    setPreferences(prev => ({
      ...prev,
      workingHours: {
        ...prev.workingHours,
        workDays: prev.workingHours.workDays.includes(day)
          ? prev.workingHours.workDays.filter(d => d !== day)
          : [...prev.workingHours.workDays, day]
      }
    }));
  };

  const toggleNotification = (key: keyof AppPreferences['notifications']) => {
    setPreferences(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key]
      }
    }));
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <i className="ri-settings-line text-blue-600 mr-3"></i>
            Settings
          </h1>
          <p className="text-gray-600 mt-1">Manage your account and application preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <div className="space-y-1">
                {tabs.map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`w-full flex items-center px-4 py-3 text-left text-sm font-medium rounded-lg cursor-pointer transition-colors ${
                      activeTab === tab.key
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <i className={`${tab.icon} mr-3`}></i>
                    {tab.label}
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <Card>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Profile Information</h2>
                  
                  <div className="flex items-center mb-6">
                    <div className="w-20 h-20 flex items-center justify-center bg-blue-100 rounded-full mr-4">
                      <i className="ri-user-line text-blue-600 text-3xl"></i>
                    </div>
                    <div>
                      <Button variant="outline" size="sm">
                        <i className="ri-camera-line mr-2"></i>
                        Change Photo
                      </Button>
                      <p className="text-xs text-gray-500 mt-1">JPG, PNG up to 2MB</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile({...profile, name: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({...profile, email: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
                      <div className="relative">
                        <select
                          value={profile.timezone}
                          onChange={(e) => setProfile({...profile, timezone: e.target.value})}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8 appearance-none cursor-pointer"
                        >
                          {timezones.map(timezone => (
                            <option key={timezone} value={timezone}>{timezone}</option>
                          ))}
                        </select>
                        <i className="ri-arrow-down-s-line absolute right-2 top-2 text-gray-400 pointer-events-none"></i>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                      <div className="relative">
                        <select
                          value={profile.language}
                          onChange={(e) => setProfile({...profile, language: e.target.value})}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-8 appearance-none cursor-pointer"
                        >
                          {languages.map(language => (
                            <option key={language} value={language}>{language}</option>
                          ))}
                        </select>
                        <i className="ri-arrow-down-s-line absolute right-2 top-2 text-gray-400 pointer-events-none"></i>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
                    <Button variant="outline" onClick={() => setShowPasswordModal(true)}>
                      <i className="ri-lock-line mr-2"></i>
                      Change Password
                    </Button>
                    <Button onClick={saveProfile}>
                      <i className="ri-save-line mr-2"></i>
                      Save Changes
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <div className="space-y-6">
                <Card>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Theme</h2>
                  <div className="grid grid-cols-3 gap-4">
                    {themes.map(theme => (
                      <button
                        key={theme.key}
                        onClick={() => setPreferences({...preferences, theme: theme.key as any})}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                          preferences.theme === theme.key
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <i className={`${theme.icon} text-2xl mb-2 block`}></i>
                        <span className="text-sm font-medium">{theme.label}</span>
                      </button>
                    ))}
                  </div>
                </Card>

                <Card>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Notifications</h2>
                  <div className="space-y-4">
                    {Object.entries(preferences.notifications).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {key === 'email' && 'Receive email notifications'}
                            {key === 'push' && 'Receive push notifications'}
                            {key === 'taskReminders' && 'Get reminders for upcoming tasks'}
                            {key === 'goalDeadlines' && 'Get notified about goal deadlines'}
                            {key === 'weeklyReports' && 'Receive weekly progress reports'}
                          </p>
                        </div>
                        <button
                          onClick={() => toggleNotification(key as any)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full cursor-pointer transition-colors ${
                            value ? 'bg-blue-600' : 'bg-gray-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              value ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Working Hours</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                        <input
                          type="time"
                          value={preferences.workingHours.start}
                          onChange={(e) => setPreferences({
                            ...preferences,
                            workingHours: {...preferences.workingHours, start: e.target.value}
                          })}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                        <input
                          type="time"
                          value={preferences.workingHours.end}
                          onChange={(e) => setPreferences({
                            ...preferences,
                            workingHours: {...preferences.workingHours, end: e.target.value}
                          })}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Working Days</label>
                      <div className="grid grid-cols-7 gap-2">
                        {workDays.map(day => (
                          <button
                            key={day}
                            onClick={() => toggleWorkDay(day)}
                            className={`px-2 py-2 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                              preferences.workingHours.workDays.includes(day)
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            {day.substring(0, 3)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end mt-6 pt-6 border-t border-gray-200">
                    <Button onClick={savePreferences}>
                      <i className="ri-save-line mr-2"></i>
                      Save Preferences
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <Card>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Data & Privacy</h2>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h3 className="font-medium text-blue-900 mb-2">Data Collection</h3>
                      <p className="text-sm text-blue-700 mb-3">
                        We collect minimal data to provide personalized insights and improve your productivity experience.
                      </p>
                      <Button variant="outline" size="sm">
                        <i className="ri-eye-line mr-2"></i>
                        View Data Policy
                      </Button>
                    </div>
                    
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h3 className="font-medium text-green-900 mb-2">Data Export</h3>
                      <p className="text-sm text-green-700 mb-3">
                        Download all your data including tasks, goals, and progress reports.
                      </p>
                      <Button variant="outline" size="sm" onClick={exportData}>
                        <i className="ri-download-line mr-2"></i>
                        Export My Data
                      </Button>
                    </div>
                    
                    <div className="p-4 bg-yellow-50 rounded-lg">
                      <h3 className="font-medium text-yellow-900 mb-2">Data Sharing</h3>
                      <p className="text-sm text-yellow-700 mb-3">
                        Control how your data is used for analytics and improvements.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Allow anonymous analytics</span>
                        <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 cursor-pointer">
                          <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-red-50 rounded-lg">
                      <h3 className="font-medium text-red-900 mb-2">Delete Account</h3>
                      <p className="text-sm text-red-700 mb-3">
                        Permanently delete your account and all associated data. This action cannot be undone.
                      </p>
                      <Button variant="outline" size="sm" onClick={() => setShowDeleteModal(true)} className="text-red-600 border-red-600 hover:bg-red-50">
                        <i className="ri-delete-bin-line mr-2"></i>
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Help Tab */}
            {activeTab === 'help' && (
              <div className="space-y-6">
                <Card>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Help & Support</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 border border-gray-200 rounded-lg">
                      <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-full mb-3">
                        <i className="ri-question-line text-blue-600 text-xl"></i>
                      </div>
                      <h3 className="font-medium text-gray-900 mb-2">FAQ</h3>
                      <p className="text-sm text-gray-600 mb-3">
                        Find answers to common questions about using the productivity coach.
                      </p>
                      <Button variant="outline" size="sm">
                        <i className="ri-external-link-line mr-2"></i>
                        View FAQ
                      </Button>
                    </div>
                    
                    <div className="p-4 border border-gray-200 rounded-lg">
                      <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full mb-3">
                        <i className="ri-mail-line text-green-600 text-xl"></i>
                      </div>
                      <h3 className="font-medium text-gray-900 mb-2">Contact Support</h3>
                      <p className="text-sm text-gray-600 mb-3">
                        Get in touch with our support team for personalized help.
                      </p>
                      <Button variant="outline" size="sm">
                        <i className="ri-send-plane-line mr-2"></i>
                        Contact Us
                      </Button>
                    </div>
                    
                    <div className="p-4 border border-gray-200 rounded-lg">
                      <div className="w-12 h-12 flex items-center justify-center bg-purple-100 rounded-full mb-3">
                        <i className="ri-book-line text-purple-600 text-xl"></i>
                      </div>
                      <h3 className="font-medium text-gray-900 mb-2">User Guide</h3>
                      <p className="text-sm text-gray-600 mb-3">
                        Learn how to make the most of your productivity coach features.
                      </p>
                      <Button variant="outline" size="sm">
                        <i className="ri-book-open-line mr-2"></i>
                        Read Guide
                      </Button>
                    </div>
                    
                    <div className="p-4 border border-gray-200 rounded-lg">
                      <div className="w-12 h-12 flex items-center justify-center bg-orange-100 rounded-full mb-3">
                        <i className="ri-feedback-line text-orange-600 text-xl"></i>
                      </div>
                      <h3 className="font-medium text-gray-900 mb-2">Feedback</h3>
                      <p className="text-sm text-gray-600 mb-3">
                        Share your thoughts and suggestions to help us improve.
                      </p>
                      <Button variant="outline" size="sm">
                        <i className="ri-chat-3-line mr-2"></i>
                        Give Feedback
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">App Information</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Version</span>
                      <span className="text-sm font-medium">1.2.4</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Last Updated</span>
                      <span className="text-sm font-medium">January 15, 2024</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Build</span>
                      <span className="text-sm font-medium">20240115.1</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3 mt-6 pt-6 border-t border-gray-200">
                    <Button variant="outline" size="sm">
                      <i className="ri-refresh-line mr-2"></i>
                      Check Updates
                    </Button>
                    <Button variant="outline" size="sm">
                      <i className="ri-information-line mr-2"></i>
                      Release Notes
                    </Button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>

        {/* Password Change Modal */}
        {showPasswordModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Change Password</h3>
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line"></i>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                  <input
                    type="password"
                    value={passwordData.current}
                    onChange={(e) => setPasswordData({...passwordData, current: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                  <input
                    type="password"
                    value={passwordData.new}
                    onChange={(e) => setPasswordData({...passwordData, new: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    value={passwordData.confirm}
                    onChange={(e) => setPasswordData({...passwordData, confirm: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={changePassword}
                  className="flex-1"
                  disabled={!passwordData.current || !passwordData.new || !passwordData.confirm}
                >
                  Change Password
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Account Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-red-600">Delete Account</h3>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line"></i>
                </button>
              </div>

              <div className="mb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-red-100 rounded-full mx-auto mb-4">
                  <i className="ri-alert-line text-red-600 text-xl"></i>
                </div>
                <p className="text-gray-600 text-center">
                  This action cannot be undone. All your data, including tasks, goals, and progress will be permanently deleted.
                </p>
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={deleteAccount}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                >
                  Delete Account
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}