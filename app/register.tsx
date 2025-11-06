import { useRegister } from '@/hooks/useAuth';
import { RegisterFormData, registerSchema } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function RegisterScreen() {
  const registerMutation = useRegister();

  // Initialize form with validation
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  // Handle form submission
  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerMutation.mutateAsync(data);
      
      // Show success message
      Alert.alert('Success', 'Account created successfully!');
      
      // Navigate to home
      router.replace('/(tabs)');
    } catch (error: any) {
      // Handle validation errors
      if (error?.statusCode === 422 && error?.errors) {
        const errorMessages = Object.values(error.errors).flat().join('\n');
        Alert.alert('Validation Error', errorMessages);
      } else {
        Alert.alert(
          'Registration Failed',
          error?.message || 'Unable to create account. Please try again.'
        );
      }
    }
  };

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="flex-1 px-6 pt-16 pb-10">
        {/* Header */}
        <View className="mb-8">
          <Text className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Create Account 🚀
          </Text>
          <Text className="text-gray-600 dark:text-gray-400 text-lg">
            Sign up to get started
          </Text>
        </View>

        {/* Name Input */}
        <View className="mb-4">
          <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">
            Full Name
          </Text>
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                className={`bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-4 text-gray-900 dark:text-white text-base ${
                  errors.name ? 'border-2 border-red-500' : 'border border-gray-200 dark:border-gray-700'
                }`}
                placeholder="Enter your full name"
                placeholderTextColor="#9ca3af"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                autoCapitalize="words"
              />
            )}
          />
          {errors.name && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.name.message}
            </Text>
          )}
        </View>

        {/* Email Input */}
        <View className="mb-4">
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
        <View className="mb-4">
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
                placeholder="Create a password"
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
          {/* Password Requirements */}
          <View className="mt-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
            <Text className="text-xs text-gray-600 dark:text-gray-400">
              Password must contain:
            </Text>
            <Text className="text-xs text-gray-600 dark:text-gray-400">
              • At least 6 characters
            </Text>
            <Text className="text-xs text-gray-600 dark:text-gray-400">
              • One uppercase letter
            </Text>
            <Text className="text-xs text-gray-600 dark:text-gray-400">
              • One lowercase letter
            </Text>
            <Text className="text-xs text-gray-600 dark:text-gray-400">
              • One number
            </Text>
          </View>
        </View>

        {/* Confirm Password Input */}
        <View className="mb-4">
          <Text className="text-gray-700 dark:text-gray-300 font-medium mb-2">
            Confirm Password
          </Text>
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                className={`bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-4 text-gray-900 dark:text-white text-base ${
                  errors.confirmPassword ? 'border-2 border-red-500' : 'border border-gray-200 dark:border-gray-700'
                }`}
                placeholder="Re-enter your password"
                placeholderTextColor="#9ca3af"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                secureTextEntry
                autoCapitalize="none"
              />
            )}
          />
          {errors.confirmPassword && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.confirmPassword.message}
            </Text>
          )}
        </View>

        {/* Terms Checkbox */}
        <View className="mb-6">
          <Controller
            control={control}
            name="acceptTerms"
            render={({ field: { onChange, value } }) => (
              <TouchableOpacity
                onPress={() => onChange(!value)}
                className="flex-row items-center"
              >
                <View
                  className={`w-6 h-6 rounded border-2 mr-3 items-center justify-center ${
                    value
                      ? 'bg-blue-500 border-blue-500'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  {value && (
                    <Text className="text-white font-bold">✓</Text>
                  )}
                </View>
                <Text className="flex-1 text-gray-600 dark:text-gray-400">
                  I accept the{' '}
                  <Text className="text-blue-500 font-medium">
                    Terms and Conditions
                  </Text>
                </Text>
              </TouchableOpacity>
            )}
          />
          {errors.acceptTerms && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.acceptTerms.message}
            </Text>
          )}
        </View>

        {/* Register Button */}
        <TouchableOpacity
          onPress={handleSubmit(onSubmit)}
          disabled={registerMutation.isPending}
          className={`rounded-xl py-4 items-center mb-6 ${
            registerMutation.isPending ? 'bg-blue-300' : 'bg-blue-500'
          }`}
        >
          {registerMutation.isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">
              Create Account
            </Text>
          )}
        </TouchableOpacity>

        {/* Login Link */}
        <View className="flex-row justify-center items-center">
          <Text className="text-gray-600 dark:text-gray-400">
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.push('/login')}>
            <Text className="text-blue-500 font-bold">
              Sign In
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

