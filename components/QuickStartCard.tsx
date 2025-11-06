import { Linking, Text, TouchableOpacity, View } from 'react-native';

interface QuickLinkProps {
  title: string;
  description: string;
  url: string;
  color: string;
}

const QuickLink = ({ title, description, url, color }: QuickLinkProps) => (
  <TouchableOpacity
    onPress={() => Linking.openURL(url)}
    className={`${color} rounded-xl p-4 mb-3`}
  >
    <Text className="text-white font-bold text-lg mb-1">{title}</Text>
    <Text className="text-white/80 text-sm">{description}</Text>
  </TouchableOpacity>
);

export default function QuickStartCard() {
  return (
    <View className="bg-white dark:bg-gray-800 rounded-2xl p-6 m-4">
      <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        📚 Quick Start Resources
      </Text>
      <Text className="text-gray-600 dark:text-gray-400 mb-4">
        Learn more about the technologies used in this app
      </Text>

      <QuickLink
        title="Expo Documentation"
        description="Learn about Expo and Expo Router"
        url="https://docs.expo.dev/"
        color="bg-blue-500"
      />
      <QuickLink
        title="Zustand Guide"
        description="Simple state management"
        url="https://zustand-demo.pmnd.rs/"
        color="bg-purple-500"
      />
      <QuickLink
        title="TanStack Query"
        description="Powerful data fetching"
        url="https://tanstack.com/query/"
        color="bg-red-500"
      />
      <QuickLink
        title="NativeWind Docs"
        description="Tailwind CSS for React Native"
        url="https://www.nativewind.dev/"
        color="bg-cyan-500"
      />
    </View>
  );
}

