# Code Walkthrough - Understanding Every File

## 📁 Complete File-by-File Explanation

---

## 1. Root Configuration Files

### **package.json** - Project Dependencies

```json
{
  "name": "hello-world",
  "main": "expo-router/entry",  // Entry point for Expo Router
  "version": "1.0.0",
  "scripts": {
    "start": "expo start",        // Start development server
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
  },
  "dependencies": {
    // Core Expo packages
    "expo": "~54.0.20",           // React Native framework
    "expo-router": "~6.0.13",     // File-based routing
    
    // UI & Styling
    "nativewind": "^4.2.1",       // Tailwind CSS for React Native
    "tailwindcss": "^3.3.2",      // CSS framework
    
    // State Management
    "zustand": "^5.0.8",          // Lightweight state management
    
    // API & Data Fetching
    "@tanstack/react-query": "^5.90.5",  // Data fetching/caching
    "axios": "^1.12.2",           // HTTP client
    
    // React Native Core
    "react": "19.1.0",
    "react-native": "0.81.5"
  }
}
```

**What each dependency does:**

| Package | Purpose | Android Equivalent |
|---------|---------|-------------------|
| `expo` | Framework for React Native | Android SDK |
| `expo-router` | Navigation system | Navigation Component |
| `zustand` | State management | ViewModel + StateFlow |
| `@tanstack/react-query` | API caching & management | Room + Repository |
| `axios` | HTTP requests | Retrofit |
| `nativewind` | Styling | Material Theme |

---

### **tsconfig.json** - TypeScript Configuration

```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": ["./*"]  // Allows: import X from '@/store/useStore'
    }
  }
}
```

**What it means:**
- `"strict": true` → Type safety (like Kotlin's null safety)
- `"@/*"` → Shortcut for imports (no need for `../../store`)
- Similar to Kotlin compiler options

---

### **babel.config.js** - JavaScript Compiler

```javascript
module.exports = function (api) {
  api.cache(true);  // Cache compilation for faster builds
  return {
    presets: [
      // Expo's default preset with NativeWind support
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      // Enable NativeWind transformations
      "nativewind/babel",
    ],
  };
};
```

**What it does:**
- Transforms modern JavaScript to compatible code
- Enables NativeWind className support
- Like Kotlin compiler that transforms your code

---

### **metro.config.js** - Bundler Configuration

```javascript
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

// Get Expo's default Metro configuration
const config = getDefaultConfig(__dirname);

// Wrap with NativeWind to process CSS
module.exports = withNativeWind(config, { 
  input: './global.css'  // Point to your CSS file
});
```

**What it does:**
- Metro bundles all JS files into one package
- Processes CSS for NativeWind
- Like Gradle building your APK

---

### **tailwind.config.js** - Styling Configuration

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tell Tailwind which files to scan for classes
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}'
  ],
  
  // Use NativeWind preset for React Native compatibility
  presets: [require("nativewind/preset")],
  
  // Customize your theme
  theme: {
    extend: {
      // Add custom colors, fonts, spacing, etc.
      // colors: {
      //   primary: '#3B82F6',
      // }
    },
  },
  plugins: [],
};
```

**How to customize:**
```javascript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',
      secondary: '#10B981',
    },
    spacing: {
      '72': '18rem',
      '84': '21rem',
    },
    fontFamily: {
      sans: ['Roboto', 'sans-serif'],
    },
  },
}
```

---

### **global.css** - Tailwind Directives

```css
@tailwind base;       /* Reset styles */
@tailwind components; /* Component classes */
@tailwind utilities;  /* Utility classes (bg-blue-500, etc.) */
```

**What each does:**
- `base` → Reset default styles
- `components` → Reusable component styles
- `utilities` → All the utility classes (flex, bg-red-500, etc.)

---

### **app.json** - App Configuration

```json
{
  "expo": {
    "name": "hello-world",              // App name
    "slug": "hello-world",              // URL identifier
    "version": "1.0.0",                 // App version
    "orientation": "portrait",           // Lock orientation
    "icon": "./assets/images/icon.png",  // App icon
    "scheme": "myapp",                  // Deep link scheme
    "userInterfaceStyle": "automatic",   // Light/dark mode
    "splash": {                         // Splash screen
      "image": "./assets/images/splash-icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "web": {
      "bundler": "metro",  // Use Metro for web (required for NativeWind)
      "favicon": "./assets/images/favicon.png"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.yourcompany.helloworld"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "package": "com.yourcompany.helloworld"
    }
  }
}
```

**Android equivalents:**
- `name` → `android:label` in manifest
- `icon` → mipmap resources
- `version` → versionName
- `package` → applicationId

---

## 2. App Structure Files

### **app/_layout.tsx** - Root Layout (Like MainActivity)

```typescript
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';

import { useColorScheme } from '@/components/useColorScheme';
import '../global.css';  // Import Tailwind CSS

// Prevent splash screen from hiding automatically
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Load custom fonts
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  // Handle font loading errors
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  // Hide splash screen when fonts are loaded
  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  // Don't render until fonts are loaded
  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();  // Get light/dark mode

  return (
    // Wrap with TanStack Query provider (for API caching)
    <QueryClientProvider client={queryClient}>
      {/* Theme provider (light/dark mode) */}
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        {/* Stack navigator - manages screen stack */}
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
        </Stack>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
```

**Line-by-line explanation:**

1. **Imports:**
   - `Stack` → Navigation stack (like FragmentContainerView)
   - `QueryClientProvider` → Wraps app for API caching
   - `ThemeProvider` → Light/dark mode support
   - `'../global.css'` → Loads Tailwind styles

2. **SplashScreen.preventAutoHideAsync():**
   - Keeps splash screen visible while loading
   - Like Android's SplashScreen API

3. **useFonts():**
   - Loads custom fonts
   - Returns `[loaded, error]` state

4. **useEffect hooks:**
   - First: Throws error if font loading fails
   - Second: Hides splash when ready

5. **QueryClientProvider:**
   - Enables TanStack Query throughout app
   - All child components can use `useQuery()`

6. **ThemeProvider:**
   - Applies light/dark theme
   - Similar to Material Theme in Android

7. **Stack:**
   - Navigation container
   - Each `Stack.Screen` is a route

---

### **app/(tabs)/_layout.tsx** - Tab Navigation

```typescript
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2f95dc',  // Active tab color
        headerShown: false,                 // Hide header
      }}
    >
      {/* First tab */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
        }}
      />
      
      {/* Second tab */}
      <Tabs.Screen
        name="two"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="cog" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
```

**What it does:**
- Creates bottom tab navigation
- Like `BottomNavigationView` in Android
- File name (`index`, `two`) determines route

---

### **app/(tabs)/index.tsx** - Home Screen (Full Explanation)

```typescript
// React Native UI components
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';

// Our custom hooks
import { useCreatePost, usePosts } from '@/hooks/useApi';
import { useCounterStore } from '@/store/useStore';

export default function TabOneScreen() {
  // 1. GET STATE FROM ZUSTAND STORE
  // Like: val count by viewModel.count.collectAsState()
  const { count, increment, decrement, reset } = useCounterStore();
  
  // 2. GET API DATA FROM TANSTACK QUERY
  // Like: val posts by viewModel.posts.collectAsState()
  const { data: posts, isLoading, error, refetch } = usePosts();
  
  // 3. GET MUTATION FUNCTION
  // Like: viewModel.createPost()
  const createPost = useCreatePost();

  // 4. HANDLE CREATE POST
  const handleCreatePost = () => {
    createPost.mutate({
      title: 'New Post from React Native',
      body: 'This is a test post',
      userId: 1,
    });
  };

  return (
    // ScrollView = LazyColumn in Compose
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="p-6">
        
        {/* HEADER */}
        <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome! 👋
        </Text>
        <Text className="text-gray-600 dark:text-gray-400 mb-8">
          React Native + Expo Router + NativeWind
        </Text>

        {/* ZUSTAND COUNTER EXAMPLE */}
        <View className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Zustand Counter
          </Text>
          
          {/* Counter Controls - Like Row in Compose */}
          <View className="flex-row items-center justify-center mb-4">
            {/* Decrement Button */}
            <TouchableOpacity
              onPress={decrement}
              className="bg-red-500 rounded-full w-12 h-12 items-center justify-center"
            >
              <Text className="text-white text-2xl font-bold">-</Text>
            </TouchableOpacity>
            
            {/* Count Display */}
            <Text className="text-5xl font-bold text-gray-900 dark:text-white mx-8">
              {count}
            </Text>
            
            {/* Increment Button */}
            <TouchableOpacity
              onPress={increment}
              className="bg-green-500 rounded-full w-12 h-12 items-center justify-center"
            >
              <Text className="text-white text-2xl font-bold">+</Text>
            </TouchableOpacity>
          </View>
          
          {/* Reset Button */}
          <TouchableOpacity
            onPress={reset}
            className="bg-gray-800 dark:bg-gray-700 rounded-lg py-3 items-center"
          >
            <Text className="text-white font-semibold">Reset</Text>
          </TouchableOpacity>
        </View>

        {/* TANSTACK QUERY + AXIOS EXAMPLE */}
        <View className="bg-purple-50 dark:bg-purple-900/20 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            TanStack Query + Axios
          </Text>
          
          {/* Action Buttons */}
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

          {/* Loading State - Like CircularProgressIndicator */}
          {isLoading && (
            <View className="items-center py-4">
              <ActivityIndicator size="large" color="#a855f7" />
            </View>
          )}

          {/* Error State */}
          {error && (
            <View className="bg-red-100 dark:bg-red-900/30 rounded-lg p-4 mb-4">
              <Text className="text-red-800 dark:text-red-200">
                Error: {error.message}
              </Text>
            </View>
          )}

          {/* Success State */}
          {createPost.isSuccess && (
            <View className="bg-green-100 dark:bg-green-900/30 rounded-lg p-4 mb-4">
              <Text className="text-green-800 dark:text-green-200">
                Post created successfully!
              </Text>
            </View>
          )}

          {/* Posts List */}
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

        {/* NATIVEWIND INFO */}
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
```

**Key patterns to understand:**

1. **Destructuring state:**
   ```typescript
   const { count, increment } = useCounterStore();
   // Like: val (count, increment) = viewModel
   ```

2. **Conditional rendering:**
   ```typescript
   {isLoading && <ActivityIndicator />}
   // Like: if (isLoading) { CircularProgressIndicator() }
   ```

3. **Mapping arrays:**
   ```typescript
   {posts.map((post) => <View key={post.id}>...)}
   // Like: posts.forEach { post -> ... }
   ```

4. **Event handlers:**
   ```typescript
   onPress={increment}
   // Like: onClick = { increment() }
   ```

---

## 3. State Management Files

### **store/useStore.ts** - Zustand Stores

```typescript
import { create } from 'zustand';

// COUNTER STORE - Simple state example
interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const useCounterStore = create<CounterState>((set) => ({
  // Initial state
  count: 0,
  
  // Actions that modify state
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));
```


**Android ViewModel equivalent:**

```kotlin
class CounterViewModel : ViewModel() {
    private val _count = MutableStateFlow(0)
    val count: StateFlow<Int> = _count.asStateFlow()
    
    fun increment() {
        _count.value++
    }
    
    fun decrement() {
        _count.value--
    }
    
    fun reset() {
        _count.value = 0
    }
}
```

**Zustand advantages:**
- ✅ Less boilerplate (no StateFlow/LiveData)
- ✅ Automatic re-renders
- ✅ No need for `collectAsState()`
- ✅ Can be used outside components

---

```typescript
// USER AUTHENTICATION STORE
interface User {
  id: string;
  name: string;
  email: string;
}

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isAuthenticated: false,
  
  setUser: (user) => set({ 
    user, 
    isAuthenticated: true 
  }),
  
  logout: () => set({ 
    user: null, 
    isAuthenticated: false 
  }),
}));

// Usage in component:
// const { user, isAuthenticated, setUser, logout } = useUserStore();
```

---

```typescript
// APP SETTINGS STORE
interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  language: string;
  notifications: boolean;
}

interface AppSettingsState extends AppSettings {
  setTheme: (theme: AppSettings['theme']) => void;
  setLanguage: (language: string) => void;
  toggleNotifications: () => void;
}


export const useAppSettingsStore = create<AppSettingsState>((set) => ({
  // Initial state
  theme: 'system',
  language: 'en',
  notifications: true,
  
  // Actions
  setTheme: (theme) => set({ theme }),
  setLanguage: (language) => set({ language }),
  toggleNotifications: () => set((state) => ({ 
    notifications: !state.notifications 
  })),
}));
```

**Key concepts:**

1. **`create<Type>`**: Defines store with TypeScript types
2. **`set()`**: Updates state (triggers re-render)
3. **`set((state) => ({}))`**: Access previous state
4. **No providers needed**: Just import and use

---

## 4. API Integration Files

### **lib/api.ts** - Axios Configuration

```typescript
import axios from 'axios';

// Create axios instance - like Retrofit.Builder()
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',  // Your API base URL
  timeout: 10000,                                    // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// REQUEST INTERCEPTOR - runs before each request
api.interceptors.request.use(
  (config) => {
    // Add auth token to requests
    // const token = getToken();  // Get from storage
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    
    console.log('Request:', config.method, config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// RESPONSE INTERCEPTOR - runs after each response
api.interceptors.response.use(
  (response) => {
    // Success: just return response
    return response;
  },
  (error) => {
    // Handle errors globally
    if (error.response?.status === 401) {
      // Unauthorized - redirect to login
      console.log('Unauthorized access');
      // router.push('/login');
    }
    
    if (error.response?.status === 500) {
      console.log('Server error');
    }
    
    return Promise.reject(error);
  }
);

export default api;
```

**Android Retrofit equivalent:**

```kotlin
object RetrofitInstance {
    private val okHttpClient = OkHttpClient.Builder()
        .addInterceptor { chain ->
            val request = chain.request().newBuilder()
                .addHeader("Authorization", "Bearer $token")
                .build()
            chain.proceed(request)
        }
        .build()
    
    val api: ApiService by lazy {
        Retrofit.Builder()
            .baseUrl("https://api.example.com")
            .client(okHttpClient)
            .addConverterFactory(GsonConverterFactory.create())
            .build()
            .create(ApiService::class.java)
    }
}
```

---

### **lib/queryClient.ts** - TanStack Query Configuration

```typescript
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,                      // Retry failed requests 2 times
      staleTime: 5 * 60 * 1000,      // Data fresh for 5 minutes
      gcTime: 10 * 60 * 1000,        // Cache for 10 minutes (formerly cacheTime)
      refetchOnWindowFocus: false,    // Don't refetch when app regains focus
    },
    mutations: {
      retry: 1,                      // Retry mutations once
    },
  },
});
```

**What each option means:**

| Option | Description | Android Equivalent |
|--------|-------------|-------------------|
| `retry` | How many times to retry failed requests | OkHttp retry |
| `staleTime` | How long data is considered fresh | Room cache TTL |
| `gcTime` | How long to keep unused data in cache | Room cache duration |
| `refetchOnWindowFocus` | Auto-refetch when app becomes active | `onResume()` refresh |

---

### **hooks/useApi.ts** - TanStack Query Hooks

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';

// TYPES
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface CreatePostData {
  title: string;
  body: string;
  userId: number;
}

// ============================================
// FETCH POSTS - GET REQUEST
// ============================================
export const usePosts = () => {
  return useQuery({
    queryKey: ['posts'],                    // Unique cache key
    queryFn: async () => {                  // Function that fetches data
      const { data } = await api.get<Post[]>('/posts');
      return data;
    },
  });
};

// Usage:
// const { data, isLoading, error, refetch } = usePosts();
```

**Android ViewModel equivalent:**

```kotlin
class PostViewModel : ViewModel() {
    private val _posts = MutableStateFlow<List<Post>>(emptyList())
    val posts: StateFlow<List<Post>> = _posts
    
    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading
    
    private val _error = MutableStateFlow<String?>(null)
    val error: StateFlow<String?> = _error
    
    fun fetchPosts() {
        viewModelScope.launch {
            _isLoading.value = true
            try {
                _posts.value = repository.getPosts()
            } catch (e: Exception) {
                _error.value = e.message
            } finally {
                _isLoading.value = false
            }
        }
    }
}
```

**TanStack Query advantages:**
- ✅ Automatic loading/error states
- ✅ Automatic caching
- ✅ Automatic refetching
- ✅ Much less code

---

```typescript
// ============================================
// FETCH SINGLE POST - GET REQUEST WITH PARAM
// ============================================
export const usePost = (postId: number) => {
  return useQuery({
    queryKey: ['post', postId],             // Cache key includes ID
    queryFn: async () => {
      const { data } = await api.get<Post>(`/posts/${postId}`);
      return data;
    },
    enabled: !!postId,                      // Only fetch if postId exists
  });
};


// Usage:
// const { data: post } = usePost(1);
```
---

```typescript
// ============================================
// CREATE POST - POST REQUEST (MUTATION)
// ============================================
export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newPost: CreatePostData) => {
      const { data } = await api.post<Post>('/posts', newPost);
      return data;
    },
    onSuccess: () => {
      // After successful creation, refetch posts list
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};

// Usage:
// const createPost = useCreatePost();
// createPost.mutate({ title: 'New Post', body: 'Content', userId: 1 });
// if (createPost.isPending) → show loading
// if (createPost.isSuccess) → show success message
```

---

```typescript
// ============================================
// UPDATE POST - PUT REQUEST
// ============================================
export const useUpdatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updateData }: Partial<Post> & { id: number }) => {
      const { data } = await api.put<Post>(`/posts/${id}`, updateData);
      return data;
    },
    onSuccess: (data) => {
      // Invalidate both lists and individual post
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['post', data.id] });
    },
  });
};
```

---

```typescript
// ============================================
// DELETE POST - DELETE REQUEST
// ============================================
export const useDeletePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: number) => {
      await api.delete(`/posts/${postId}`);
      return postId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};
```

**Key concepts:**

1. **`useQuery`**: For GET requests (fetching data)
2. **`useMutation`**: For POST/PUT/DELETE (changing data)
3. **`queryKey`**: Unique identifier for cached data
4. **`queryFn`**: Function that performs the request
5. **`invalidateQueries`**: Marks cache as stale, triggers refetch

---

## 5. Component Files

### **components/QuickStartCard.tsx** - Reusable Component

```typescript
import { Linking, Text, TouchableOpacity, View } from 'react-native';

// PROPS INTERFACE - like function parameters
interface QuickLinkProps {
  title: string;
  description: string;
  url: string;
  color: string;
}

// CHILD COMPONENT
const QuickLink = ({ title, description, url, color }: QuickLinkProps) => (
  <TouchableOpacity
    onPress={() => Linking.openURL(url)}  // Open URL in browser
    className={`${color} rounded-xl p-4 mb-3`}
  >
    <Text className="text-white font-bold text-lg mb-1">{title}</Text>
    <Text className="text-white/80 text-sm">{description}</Text>
  </TouchableOpacity>
);

// PARENT COMPONENT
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
    </View>
  );
}
```

**Jetpack Compose equivalent:**

```kotlin
@Composable
fun QuickLink(
    title: String,
    description: String,
    url: String,
    color: Color
) {
    val uriHandler = LocalUriHandler.current
    
    Card(
        onClick = { uriHandler.openUri(url) },
        colors = CardDefaults.cardColors(containerColor = color),
        modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(title, fontWeight = FontWeight.Bold, fontSize = 18.sp)
            Text(description, fontSize = 14.sp)
        }
    }
}

@Composable
fun QuickStartCard() {
    Card(modifier = Modifier.fillMaxWidth()) {
        Column(modifier = Modifier.padding(24.dp)) {
            Text("📚 Quick Start Resources", fontSize = 24.sp)
            Spacer(modifier = Modifier.height(8.dp))
            
            QuickLink(
                title = "Expo Documentation",
                description = "Learn about Expo and Expo Router",
                url = "https://docs.expo.dev/",
                color = Color.Blue
            )
        }
    }
}
```

---

## 🎓 Summary: Key Patterns

### 1. **Component Structure**
```typescript
// Import dependencies
import { View, Text } from 'react-native';
import { useStore } from '@/store/useStore';

// Define component
export default function MyComponent() {
  // Hooks (state, API calls)
  const { data, loading } = useStore();
  
  // Event handlers
  const handleClick = () => { };
  
  // Render UI
  return (
    <View>
      <Text>Hello</Text>
    </View>
  );
}
```

### 2. **State Management Pattern**
```typescript
// Create store
export const useMyStore = create((set) => ({
  data: null,
  setData: (data) => set({ data }),
}));

// Use in component
const { data, setData } = useMyStore();
```

### 3. **API Pattern**
```typescript
// Define hook
export const useData = () => {
  return useQuery({
    queryKey: ['data'],
    queryFn: async () => {
      const { data } = await api.get('/endpoint');
      return data;
    },
  });
};

// Use in component
const { data, isLoading, error } = useData();
```

---

**🎉 You now understand every file in your React Native project!**

