import { useCreatePost, usePosts } from '@/hooks/useApi';
import { useCounterStore } from '@/store/useStore';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function TabOneScreen() {
  const { count, increment, decrement, reset } = useCounterStore();
  const { data: posts, isLoading, error, refetch } = usePosts();
  const createPost = useCreatePost();

  const handleCreatePost = () => {
    createPost.mutate({
      title: 'New Post from React Native',
      body: 'This is a test post created using TanStack Query and Axios',
      userId: 1,
    });
  };

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="p-6">
        {/* Header */}
        <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome! 👋
        </Text>
        <Text className="text-gray-600 dark:text-gray-400 mb-8">
          React Native + Expo Router + NativeWind
        </Text>

        {/* Zustand Counter Example */}
        <View className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Zustand Counter
          </Text>
          <View className="flex-row items-center justify-center mb-4">
            <TouchableOpacity
              onPress={decrement}
              className="bg-red-500 rounded-full w-12 h-12 items-center justify-center"
            >
              <Text className="text-white text-2xl font-bold">-</Text>
            </TouchableOpacity>
            <Text className="text-5xl font-bold text-gray-900 dark:text-white mx-8">
              {count}
            </Text>
            <TouchableOpacity
              onPress={increment}
              className="bg-green-500 rounded-full w-12 h-12 items-center justify-center"
            >
              <Text className="text-white text-2xl font-bold">+</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={reset}
            className="bg-gray-800 dark:bg-gray-700 rounded-lg py-3 items-center"
          >
            <Text className="text-white font-semibold">Reset</Text>
          </TouchableOpacity>
        </View>

        {/* TanStack Query + Axios Example */}
        <View className="bg-purple-50 dark:bg-purple-900/20 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            TanStack Query + Axios
          </Text>
          
          <View className="flex-row gap-2 mb-4">
            <TouchableOpacity
              onPress={() => refetch()}
              className="flex-1 bg-purple-500 rounded-lg py-3 items-center"
            >
              <Text className="text-white font-semibold">Fetch Posts</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleCreatePost}
              disabled={createPost.isPending}
              className="flex-1 bg-green-500 rounded-lg py-3 items-center"
            >
              <Text className="text-white font-semibold">
                {createPost.isPending ? 'Creating...' : 'Create Post'}
              </Text>
            </TouchableOpacity>
          </View>

          {isLoading && (
            <View className="items-center py-4">
              <ActivityIndicator size="large" color="#a855f7" />
            </View>
          )}

          {error && (
            <View className="bg-red-100 dark:bg-red-900/30 rounded-lg p-4 mb-4">
              <Text className="text-red-800 dark:text-red-200">
                Error: {error.message}
              </Text>
            </View>
          )}

          {createPost.isSuccess && (
            <View className="bg-green-100 dark:bg-green-900/30 rounded-lg p-4 mb-4">
              <Text className="text-green-800 dark:text-green-200">
                Post created successfully!
              </Text>
            </View>
          )}

          {posts && (
            <View>
              <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">
                Fetched {posts.length} posts
              </Text>
              <View className="max-h-60">
                {posts.slice(0, 3).map((post) => (
                  <View
                    key={post.id}
                    className="bg-white dark:bg-gray-800 rounded-lg p-3 mb-2 border border-gray-200 dark:border-gray-700"
                  >
                    <Text className="text-gray-900 dark:text-white font-semibold mb-1">
                      {post.title}
                    </Text>
                    <Text className="text-gray-600 dark:text-gray-400 text-sm" numberOfLines={2}>
                      {post.body}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* NativeWind Info */}
        <View className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl p-6">
          <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Styled with NativeWind ✨
          </Text>
          <Text className="text-gray-600 dark:text-gray-400">
            All UI elements use Tailwind CSS classes via NativeWind
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
