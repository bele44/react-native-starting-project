# Complete Setup Guide - React Native for Android Developers

## 🎯 For Developers Coming from Android/Jetpack Compose

This guide explains React Native concepts using Android/Jetpack Compose terminology you already know.

---

## 📱 React Native vs Jetpack Compose - Quick Comparison

| Jetpack Compose | React Native | Purpose |
|----------------|--------------|---------|
| `@Composable` | `function Component()` | UI component function |
| `Column {}` | `<View style={{flexDirection: 'column'}}>` | Vertical layout |
| `Row {}` | `<View style={{flexDirection: 'row'}}>` | Horizontal layout |
| `Text()` | `<Text>` | Display text |
| `Button()` | `<TouchableOpacity>` or `<Pressable>` | Clickable element |
| `remember {}` | `useState()` | Local state |
| `ViewModel` | Zustand Store | Global state |
| `LazyColumn` | `<FlatList>` or `<ScrollView>` | Scrollable list |
| `Modifier` | `style` or `className` | Styling |
| `Material3` colors | NativeWind/Tailwind | UI styling system |
| `NavHost/Navigation` | Expo Router | Navigation |
| `Retrofit/OkHttp` | Axios | HTTP client |
| `Room/DataStore` | AsyncStorage | Local storage |

---

## 📁 Project Structure Explained

```
hello-world/
├── app/                          # 📱 SCREENS (like Android Activities/Fragments)
│   ├── _layout.tsx              # Root layout - like MainActivity with theme setup
│   ├── (tabs)/                  # Tab navigation (like BottomNavigationBar)
│   │   ├── _layout.tsx          # Tab configuration
│   │   ├── index.tsx            # First tab (Home screen)
│   │   └── two.tsx              # Second tab (Settings screen)
│   ├── modal.tsx                # Modal screen (like Dialog)
│   └── +not-found.tsx           # 404 screen
│
├── components/                   # 🧩 REUSABLE UI COMPONENTS
│   ├── Themed.tsx               # Themed components (light/dark mode)
│   ├── ExternalLink.tsx         # Clickable links
│   └── QuickStartCard.tsx       # Custom card component
│
├── store/                        # 🗄️ STATE MANAGEMENT (like ViewModel)
│   └── useStore.ts              # Zustand stores - global app state
│
├── hooks/                        # 🪝 CUSTOM HOOKS (like remember/derivedStateOf)
│   └── useApi.ts                # API hooks with TanStack Query
│
├── lib/                          # ⚙️ CONFIGURATION & UTILITIES
│   ├── api.ts                   # Axios setup (like Retrofit instance)
│   └── queryClient.ts           # TanStack Query config
│
├── constants/                    # 📋 CONSTANTS (like companion objects)
│   └── Colors.ts                # Color definitions
│
├── assets/                       # 🖼️ RESOURCES (like res/ folder)
│   ├── images/                  # Like drawable/
│   └── fonts/                   # Like font/
│
├── babel.config.js              # ⚙️ JavaScript compiler config
├── metro.config.js              # 📦 Bundler config (like Gradle)
├── tailwind.config.js           # 🎨 Styling configuration
├── tsconfig.json                # 📘 TypeScript configuration
├── app.json                     # 📱 App metadata (like AndroidManifest.xml)
├── package.json                 # 📦 Dependencies (like build.gradle)
└── global.css                   # 🎨 Global styles (Tailwind)
```

---

## 🔧 Configuration Files Explained

### 1. **package.json** - Like `build.gradle` (dependencies)

```json
{
  "name": "hello-world",
  "dependencies": {
    "expo": "~54.0.20",              // React Native framework
    "zustand": "^5.0.8",             // State management (ViewModel alternative)
    "@tanstack/react-query": "^5.90.5", // API caching (like Room)
    "axios": "^1.12.2",              // HTTP client (like Retrofit)
    "nativewind": "^4.2.1"           // Tailwind CSS styling
  }
}
```

**What it does:** Manages project dependencies, similar to how `build.gradle` manages Android libraries.

---

### 2. **app.json** - Like `AndroidManifest.xml`

```json
{
  "expo": {
    "name": "hello-world",         // App name
    "slug": "hello-world",         // URL identifier
    "version": "1.0.0",            // Version code/name
    "orientation": "portrait",      // Screen orientation
    "icon": "./assets/images/icon.png", // App icon (like mipmap)
    "scheme": "myapp"              // Deep linking scheme
  }
}
```

**What it does:** Defines app metadata and configuration.

---

### 3. **babel.config.js** - JavaScript/TypeScript Compiler

```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",  // Enables NativeWind (Tailwind CSS)
    ],
  };
};
```

**What it does:** Configures how JavaScript/TypeScript code is compiled (like Kotlin compiler options).

**Why you need it:** 
- Transforms modern JS to compatible code
- Enables NativeWind styling
- Similar to Kotlin compiler plugins

---

### 4. **metro.config.js** - Bundler Configuration

```javascript
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: './global.css' });
```

**What it does:** 
- Metro is the bundler (like Gradle builds your APK)
- Bundles all JavaScript files into one package
- Processes CSS for NativeWind

**Android equivalent:** Gradle build system

---

### 5. **tailwind.config.js** - Styling Configuration

```javascript
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},  // Add custom colors, fonts, etc.
  },
  plugins: [],
};
```

**What it does:** 
- Configures which files use Tailwind CSS
- Define custom colors, spacing, fonts
- Similar to Material Theme customization

---

### 6. **tsconfig.json** - TypeScript Configuration

```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true  // Type checking level
  }
}
```

**What it does:** TypeScript compiler settings (like Kotlin compiler options)

---

## 🎨 Styling: NativeWind vs Jetpack Compose

### Jetpack Compose:
```kotlin
@Composable
fun MyButton() {
    Button(
        onClick = { },
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp)
            .background(Color.Blue),
        shape = RoundedCornerShape(8.dp)
    ) {
        Text("Click Me", color = Color.White)
    }
}
```

### React Native with NativeWind:
```tsx
function MyButton() {
  return (
    <TouchableOpacity 
      onPress={() => {}}
      className="w-full px-4 py-3 bg-blue-500 rounded-lg"
    >
      <Text className="text-white font-bold">Click Me</Text>
    </TouchableOpacity>
  );
}
```

### Tailwind CSS Classes Explained:

| Class | Meaning | Compose Equivalent |
|-------|---------|-------------------|
| `flex-1` | Fill available space | `Modifier.fillMaxSize()` |
| `w-full` | Full width | `Modifier.fillMaxWidth()` |
| `h-screen` | Full height | `Modifier.fillMaxHeight()` |
| `p-4` | Padding 16dp | `Modifier.padding(16.dp)` |
| `px-4` | Horizontal padding | `Modifier.padding(horizontal = 16.dp)` |
| `py-4` | Vertical padding | `Modifier.padding(vertical = 16.dp)` |
| `m-4` | Margin 16dp | `Modifier.margin(16.dp)` |
| `bg-blue-500` | Blue background | `.background(Color.Blue)` |
| `text-white` | White text | `color = Color.White` |
| `rounded-lg` | Rounded corners | `shape = RoundedCornerShape(8.dp)` |
| `flex-row` | Horizontal layout | `Row {}` |
| `flex-col` | Vertical layout | `Column {}` |
| `items-center` | Center items (cross axis) | `horizontalAlignment = Alignment.CenterHorizontally` |
| `justify-center` | Center items (main axis) | `verticalArrangement = Arrangement.Center` |


---
## 📱 Navigation: Expo Router vs Jetpack Navigation

### Android Navigation Component:
```kotlin
// navigation/nav_graph.xml
<navigation>
    <fragment id="@+id/homeFragment" />
    <fragment id="@+id/settingsFragment" />
</navigation>

// Navigate
findNavController().navigate(R.id.settingsFragment)
```

### Expo Router (File-based):
```
app/
├── (tabs)/
│   ├── index.tsx        → Home screen (/)
│   └── settings.tsx     → Settings screen (/settings)
└── profile.tsx          → Profile screen (/profile)
```

```typescript
// Navigate
import { router } from 'expo-router';
router.push('/settings');
import { router } from 'expo-router'
```

**Key difference:** 
- **Android:** XML-based navigation graph
- **React Native:** File structure = routes automatically

---

## 🗄️ State Management Comparison

### ViewModel in Android:
```kotlin
class MainViewModel : ViewModel() {
    private val _count = MutableStateFlow(0)
    val count: StateFlow<Int> = _count.asStateFlow()
    
    fun increment() {
        _count.value++
    }
}

// In Composable
val viewModel: MainViewModel = viewModel()
val count by viewModel.count.collectAsState()
```

### Zustand in React Native:
```typescript
// store/useStore.ts
export const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));

// In Component
const { count, increment } = useCounterStore();
```

**Key differences:**
- No need for `collectAsState()` - Zustand auto-updates
- More lightweight than ViewModel
- Similar concept: global state management

---

## 🌐 API Calls: Retrofit vs Axios + TanStack Query

### Android with Retrofit:
```kotlin
// API Interface
interface ApiService {
    @GET("posts")
    suspend fun getPosts(): List<Post>
}

// ViewModel
class PostViewModel : ViewModel() {
    private val _posts = MutableStateFlow<List<Post>>(emptyList())
    val posts: StateFlow<List<Post>> = _posts
    
    init {
        viewModelScope.launch {
            _posts.value = apiService.getPosts()
        }
    }
}
```

### React Native with Axios + TanStack Query:
```typescript
// hooks/useApi.ts
export const usePosts = () => {
  return useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const { data } = await api.get('/posts');
      return data;
    },
  });
};


// In Component
const { data: posts, isLoading, error } = usePosts();
```

**Advantages over Retrofit:**
- Automatic caching
- Automatic refetching
- Built-in loading/error states
- No need to manually manage StateFlow

---

## 📄 Understanding Key Files

### **app/_layout.tsx** - Root Layout (Like MainActivity)

```typescript
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import '../global.css';  // Import global styles

export default function RootLayout() {
  // Setup fonts, splash screen, etc.
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
```

**What it does:**
- Wraps entire app with providers (like Application class)
- Sets up TanStack Query (API caching)
- Imports global styles
- Configures navigation

**Android equivalent:** MainActivity + Application class

---

### **app/(tabs)/index.tsx** - Home Screen

```typescript
import { View, Text, TouchableOpacity } from 'react-native';
import { useCounterStore } from '@/store/useStore';
import { usePosts } from '@/hooks/useApi';

export default function HomeScreen() {
  // State from Zustand (like ViewModel)
  const { count, increment } = useCounterStore();
  
  // API data from TanStack Query (like Retrofit)
  const { data: posts, isLoading } = usePosts();
  
  return (
    <View className="flex-1 p-6">
      <Text className="text-2xl font-bold">Count: {count}</Text>
      <TouchableOpacity 
        onPress={increment}
        className="bg-blue-500 p-4 rounded-lg"
      >
        <Text className="text-white">Increment</Text>
      </TouchableOpacity>
    </View>
  );
}
```

**What it does:**
- Defines a screen component
- Uses state management
- Fetches API data
- Renders UI

**Android equivalent:** Fragment with ViewModel

---

### **store/useStore.ts** - State Management (Like ViewModel)

```typescript
import { create } from 'zustand';

// Counter Store
export const useCounterStore = create((set) => ({
  // State
  count: 0,
  
  // Actions (like ViewModel functions)
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));

// User Store
export const useUserStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  
  setUser: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
```

**What it does:**
- Manages global app state
- Similar to multiple ViewModels
- Automatically triggers re-renders when state changes

**Android equivalent:** ViewModel with StateFlow

---

### **hooks/useApi.ts** - API Hooks (Like Repository + ViewModel)

```typescript
import { useQuery, useMutation } from '@tanstack/react-query';
import api from '@/lib/api';

// Fetch data (like Repository.getPosts())
export const usePosts = () => {
  return useQuery({
    queryKey: ['posts'],              // Cache key
    queryFn: async () => {            // Fetch function
      const { data } = await api.get('/posts');
      return data;
    },
  });
};

// Mutate data (like Repository.createPost())
export const useCreatePost = () => {
  return useMutation({
    mutationFn: async (newPost) => {
      const { data } = await api.post('/posts', newPost);
      return data;
    },
    onSuccess: () => {
      // Invalidate cache, refetch data
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};

```

**What it does:**
- Handles API requests
- Automatic caching
- Automatic loading/error states
- Cache invalidation

**Android equivalent:** Repository + ViewModel combined

---

### **lib/api.ts** - Axios Configuration (Like Retrofit Builder)

```typescript
import axios from 'axios';

// Create axios instance (like Retrofit.Builder())
const api = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (add auth token)
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor (handle errors)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
    }
    return Promise.reject(error);
  }
);

export default api;
```

**What it does:**
- Configures HTTP client
- Adds interceptors (like OkHttp interceptors)
- Handles auth tokens
- Error handling

**Android equivalent:** Retrofit + OkHttp setup

---

## 🚀 Complete Setup Steps

### Step 1: Install Node.js
```bash
# Download from nodejs.org
# Verify installation
node --version
npm --version
```

### Step 2: Install Expo CLI
```bash
npm install -g expo-cli
```

### Step 3: Create Project
```bash
npx create-expo-app@latest hello-world --template tabs
cd hello-world
```

### Step 4: Install Dependencies
```bash
npm install zustand @tanstack/react-query axios nativewind tailwindcss@3.3.2
```

### Step 5: Configure NativeWind

**babel.config.js:**
```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
```

**metro.config.js:**
```javascript
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);
module.exports = withNativeWind(config, { input: './global.css' });
```

**tailwind.config.js:**
```javascript
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require("nativewind/preset")],
  theme: { extend: {} },
  plugins: [],
};
```

**global.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**app.json:**
```json
{
  "expo": {
    "web": {
      "bundler": "metro"
    }
  }
}
```

### Step 6: Run the App
```bash
npm start
```

Then:
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Scan QR code with Expo Go app

---

## 🎓 Key Concepts for Android Developers

### 1. **JSX/TSX = Composable Functions**
```typescript
// React Native (TSX)
<View>
  <Text>Hello</Text>
</View>

// Is similar to Compose
Column {
  Text("Hello")
}
```

### 2. **useState = remember**
```typescript
// React Native
const [count, setCount] = useState(0);

// Compose
var count by remember { mutableStateOf(0) }
```

### 3. **useEffect = LaunchedEffect**
```typescript
// React Native
useEffect(() => {
  // Run on mount
}, []);


// Compose
LaunchedEffect(Unit) {
  // Run on mount
}
```

### 4. **Props = Parameters**
```typescript
// React Native
function Greeting({ name }: { name: string }) {
  return <Text>Hello {name}</Text>;
}
// Compose
@Composable
fun Greeting(name: String) {
  Text("Hello $name")
}
```

---

## 📚 Next Steps

1. ✅ Run the app: `npm start`
2. ✅ Explore Tab 1: See Zustand counter + API calls
3. ✅ Explore Tab 2: See state management examples
4. ✅ Modify styles in tailwind.config.js
5. ✅ Create your first screen in `app/` folder
6. ✅ Add your API endpoint in `lib/api.ts`

---

## 🆘 Common Issues

### Issue: "Something went wrong" on Expo Go
**Solution:** 
- Clear cache: `npm start -- --clear`
- Restart Metro bundler
- Check NativeWind configuration

### Issue: Styles not applying
**Solution:**
- Ensure `global.css` is imported in `app/_layout.tsx`
- Check `metro.config.js` has `withNativeWind`
- Restart Metro with `--clear` flag

### Issue: TypeScript errors
**Solution:**
```bash
npx tsc --noEmit
```
Fix reported errors

---

**You're ready to build! 🚀**

