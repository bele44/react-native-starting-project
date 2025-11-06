import { useAppSettingsStore, useUserStore } from '@/store/useStore';
import { router } from 'expo-router';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function TabTwoScreen() {
  const { user, isAuthenticated, setUser, logout } = useUserStore();
  const { theme, language, notifications, setTheme, setLanguage, toggleNotifications } = useAppSettingsStore();

  const handleLogin = () => {
    setUser({
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
    });
  };

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="p-6">
        {/* Header */}
        <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Settings ⚙️
        </Text>
        <Text className="text-gray-600 dark:text-gray-400 mb-8">
          Zustand State Management Examples
        </Text>

        {/* User Authentication State */}
        <View className="bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            User Authentication
          </Text>
          
          {isAuthenticated && user ? (
            <View>
              <View className="bg-white dark:bg-gray-800 rounded-lg p-4 mb-4 border border-gray-200 dark:border-gray-700">
                <Text className="text-gray-500 dark:text-gray-400 text-sm mb-1">Name</Text>
                <Text className="text-gray-900 dark:text-white font-semibold mb-3">
                  {user.name}
                </Text>
                <Text className="text-gray-500 dark:text-gray-400 text-sm mb-1">Email</Text>
                <Text className="text-gray-900 dark:text-white font-semibold">
                  {user.email}
                </Text>
              </View>
              <TouchableOpacity
                onPress={logout}
                className="bg-red-500 rounded-lg py-3 items-center"
              >
                <Text className="text-white font-semibold">Logout</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <View className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-4">
                <Text className="text-gray-600 dark:text-gray-400 text-center">
                  Not authenticated
                </Text>
              </View>
              <TouchableOpacity
                onPress={handleLogin}
                className="bg-indigo-500 rounded-lg py-3 items-center"
              >
                <Text className="text-white font-semibold">Login</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* App Settings State */}
        <View className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            App Settings
          </Text>

          {/* Theme Setting */}
          <View className="mb-4">
            <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">
              Theme
            </Text>
            <View className="flex-row gap-2">
              {(['light', 'dark', 'system'] as const).map((themeOption) => (
                <TouchableOpacity
                  key={themeOption}
                  onPress={() => setTheme(themeOption)}
                  className={`flex-1 py-3 rounded-lg items-center border-2 ${
                    theme === themeOption
                      ? 'bg-amber-500 border-amber-500'
                      : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
                  }`}
                >
                  <Text
                    className={`font-semibold capitalize ${
                      theme === themeOption
                        ? 'text-white'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {themeOption}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Language Setting */}
          <View className="mb-4">
            <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">
              Language
            </Text>
            <View className="flex-row gap-2">
              {[
                { code: 'en', label: 'English' },
                { code: 'es', label: 'Español' },
                { code: 'fr', label: 'Français' },
              ].map((lang) => (
                <TouchableOpacity
                  key={lang.code}
                  onPress={() => setLanguage(lang.code)}
                  className={`flex-1 py-3 rounded-lg items-center border-2 ${
                    language === lang.code
                      ? 'bg-amber-500 border-amber-500'
                      : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
                  }`}
                >
                  <Text
                    className={`font-semibold ${
                      language === lang.code
                        ? 'text-white'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {lang.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Notifications Toggle */}
          <View className="bg-white dark:bg-gray-800 rounded-lg p-4 flex-row items-center justify-between">
            <View>
              <Text className="text-gray-900 dark:text-white font-semibold mb-1">
                Notifications
              </Text>
              <Text className="text-gray-500 dark:text-gray-400 text-sm">
                {notifications ? 'Enabled' : 'Disabled'}
              </Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={toggleNotifications}
              trackColor={{ false: '#d1d5db', true: '#f59e0b' }}
              thumbColor={notifications ? '#ffffff' : '#f3f4f6'}
            />
          </View>
        </View>

        {/* Info Card */}
        <View className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 mb-6">
          <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            💡 About This Tab
          </Text>
          <Text className="text-gray-600 dark:text-gray-400 leading-6">
            This tab demonstrates Zustand state management with persistent stores for user authentication and app settings. All state updates are instant and reactive!
          </Text>
        </View>

        {/* Form Examples Card */}
        <View className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6">
          <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            📝 Form Validation Examples
          </Text>
          <Text className="text-gray-600 dark:text-gray-400 mb-4">
            Try our login and register forms with full validation
          </Text>
          <View className="flex-row gap-2">
            <TouchableOpacity
              onPress={() => router.push('/login')}
              className="flex-1 bg-purple-500 rounded-lg py-3 items-center"
            >
              <Text className="text-white font-semibold">Login Form</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/register')}
              className="flex-1 bg-pink-500 rounded-lg py-3 items-center"
            >
              <Text className="text-white font-semibold">Register Form</Text>
            </TouchableOpacity>
          </View>
        </View>
    </View>
    </ScrollView>
  );
}
