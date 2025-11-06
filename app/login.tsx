import { useLogin } from '@/hooks/useAuth';
import { LoginFormData, loginSchema } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const loginMutation = useLogin();

  // Initialize form with react-hook-form + zod validation
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  // Handle form submission
  const onSubmit = async (data: LoginFormData) => {
    try {
      await loginMutation.mutateAsync(data);
      
      // Show success message
      Alert.alert('Success', 'Login successful!');
      
      // Navigate to home
      router.replace('/(tabs)');
    } catch (error: any) {
      // Error is already handled by mutation, show user-friendly message
      Alert.alert(
        'Login Failed',
        error?.message || 'Invalid email or password. Please try again.'
      );
    }
  };

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="flex-1 px-6 pt-20">
        {/* Header */}
        <View className="mb-10">
          <Text className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome Back!
          </Text>
          <Text className="text-gray-600 dark:text-gray-400 text-lg">
            Sign in to continue
          </Text>
        </View>

        {/* Email Input */}
        <View className="mb-5">
          <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">
            Email
          </Text>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                className={`bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-4 text-gray-900 dark:text-white text-base ${
                  errors.email ? 'border-2 border-red-500' : 'border border-gray-200 dark:border-gray-700'
                }`}
                placeholder="Enter your email"
                placeholderTextColor="#9ca3af"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            )}
          />
          {errors.email && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </Text>
          )}
        </View>

        {/* Password Input */}
        <View className="mb-6">
          <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">
            Password
          </Text>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                className={`bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-4 text-gray-900 dark:text-white text-base ${
                  errors.password ? 'border-2 border-red-500' : 'border border-gray-200 dark:border-gray-700'
                }`}
                placeholder="Enter your password"
                placeholderTextColor="#9ca3af"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                secureTextEntry
                autoCapitalize="none"
              />
            )}
          />
          {errors.password && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </Text>
          )}
        </View>

        {/* Forgot Password Link */}
        <TouchableOpacity 
          onPress={() => router.push('/')}
          className="mb-6"
        >
          <Text className="text-blue-500 text-right font-medium">
            Forgot Password?
          </Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity
          onPress={handleSubmit(onSubmit)}
          disabled={loginMutation.isPending}
          className={`rounded-xl py-4 items-center mb-6 ${
            loginMutation.isPending ? 'bg-blue-300' : 'bg-blue-500'
          }`}
        >
          {loginMutation.isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">
              Sign In
            </Text>
          )}
        </TouchableOpacity>

        {/* Divider */}
        <View className="flex-row items-center mb-6">
          <View className="flex-1 h-px bg-gray-300 dark:bg-gray-700" />
          <Text className="mx-4 text-gray-500 dark:text-gray-400">OR</Text>
          <View className="flex-1 h-px bg-gray-300 dark:bg-gray-700" />
        </View>

        {/* Social Login Buttons */}
        <TouchableOpacity className="bg-gray-100 dark:bg-gray-800 rounded-xl py-4 items-center mb-4 border border-gray-300 dark:border-gray-700">
          <Text className="text-gray-700 dark:text-gray-300 font-semibold">
            Continue with Google
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="bg-gray-100 dark:bg-gray-800 rounded-xl py-4 items-center mb-6 border border-gray-300 dark:border-gray-700">
          <Text className="text-gray-700 dark:text-gray-300 font-semibold">
            Continue with Apple
          </Text>
        </TouchableOpacity>

        {/* Register Link */}
        <View className="flex-row justify-center items-center mb-10">
          <Text className="text-gray-600 dark:text-gray-400">
            Don't have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.push('/register')}>
            <Text className="text-blue-500 font-bold">
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

