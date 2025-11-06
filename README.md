# React Native Hello World 🚀

A modern React Native app built with Expo, featuring a complete tech stack for production-ready mobile applications.

## 🛠️ Tech Stack

- **[Expo](https://expo.dev/)** - React Native framework and platform
- **[Expo Router](https://expo.github.io/router/)** - File-based routing for React Native
- **[Zustand](https://zustand-demo.pmnd.rs/)** - Lightweight state management
- **[TanStack Query](https://tanstack.com/query/)** - Powerful asynchronous state management
- **[Axios](https://axios-http.com/)** - Promise-based HTTP client
- **[NativeWind](https://www.nativewind.dev/)** - Tailwind CSS for React Native
- **TypeScript** - Type safety and better developer experience

## 📁 Project Structure

```
hello-world/
├── app/                      # Expo Router pages
│   ├── (tabs)/              # Tab-based navigation
│   │   ├── index.tsx        # Home screen (Zustand + Query examples)
│   │   ├── two.tsx          # Settings screen (Zustand examples)
│   │   └── _layout.tsx      # Tab layout configuration
│   ├── _layout.tsx          # Root layout with providers
│   └── modal.tsx            # Example modal screen
├── components/              # Reusable components
├── constants/               # App constants
├── hooks/                   # Custom React hooks
│   └── useApi.ts           # TanStack Query hooks
├── lib/                     # Utilities and configurations
│   ├── api.ts              # Axios instance with interceptors
│   └── queryClient.ts      # TanStack Query client config
├── store/                   # Zustand stores
│   └── useStore.ts         # Global state stores
├── assets/                  # Images, fonts, etc.
├── babel.config.js         # Babel configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── global.css              # Global styles (Tailwind directives)
├── nativewind-env.d.ts     # NativeWind TypeScript definitions
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- [Expo Go](https://expo.dev/client) app on your mobile device
- (Optional) iOS Simulator or Android Emulator

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd hello-world
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on your preferred platform:**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your physical device

### Available Scripts

```bash
npm start          # Start Expo development server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web browser
```

## 📚 Key Features Demonstrated

### 1. **Zustand State Management**

Located in `store/useStore.ts`, featuring:
- User authentication state
- App settings (theme, language, notifications)
- Simple counter example

```typescript
// Example usage
import { useCounterStore } from '@/store/useStore';

const { count, increment, decrement } = useCounterStore();
```

### 2. **TanStack Query + Axios**

Located in `hooks/useApi.ts`, featuring:
- Data fetching with caching
- Mutations (Create, Update, Delete)
- Automatic refetching and invalidation
- Loading and error states

```typescript
// Example usage
import { usePosts, useCreatePost } from '@/hooks/useApi';

const { data, isLoading, error } = usePosts();
const createPost = useCreatePost();
```

### 3. **NativeWind Styling**

All components use Tailwind CSS classes:
```tsx
<View className="bg-blue-500 p-4 rounded-lg">
  <Text className="text-white font-bold">Hello World</Text>
</View>
```

### 4. **Expo Router Navigation**

File-based routing with:
- Tab navigation (`(tabs)` folder)
- Modal presentations
- Type-safe navigation

## 🔧 Configuration Files

### Axios Configuration (`lib/api.ts`)
- Base URL configured to JSONPlaceholder (example API)
- Request/Response interceptors for authentication
- Error handling

### TanStack Query Client (`lib/queryClient.ts`)
- Global query configuration
- Cache settings
- Retry logic

### Tailwind Config (`tailwind.config.js`)
- Content paths for React Native
- Custom theme extensions
- Plugin configurations

## 📱 Screens Overview

### Home Screen (`app/(tabs)/index.tsx`)
- **Zustand Counter**: Demonstrates state management with increment/decrement
- **TanStack Query**: Shows API data fetching with loading states
- **NativeWind**: Beautiful UI with Tailwind CSS classes

### Settings Screen (`app/(tabs)/two.tsx`)
- **User Authentication**: Login/logout functionality with Zustand
- **App Settings**: Theme, language, and notification preferences
- **Persistent State**: State persists across navigation

## 🎨 Styling with NativeWind

NativeWind allows you to use Tailwind CSS utility classes directly in React Native components:

```tsx
// Traditional StyleSheet
<View style={styles.container}>
  <Text style={styles.title}>Hello</Text>
</View>

// With NativeWind
<View className="flex-1 items-center justify-center">
  <Text className="text-2xl font-bold">Hello</Text>
</View>
```

## 🔗 API Integration

The app uses JSONPlaceholder as a demo API. To connect to your own backend:

1. Update the `baseURL` in `lib/api.ts`:
   ```typescript
   const api = axios.create({
     baseURL: 'https://your-api.com',
     // ...
   });
   ```

2. Add authentication tokens in the request interceptor:
   ```typescript
   api.interceptors.request.use((config) => {
     const token = getToken();
     if (token) {
       config.headers.Authorization = `Bearer ${token}`;
     }
     return config;
   });
   ```

## 🧪 Adding New Features

### Creating a New Screen
1. Add a new file in `app/` folder (e.g., `profile.tsx`)
2. Expo Router automatically creates a route

### Adding a New Zustand Store
1. Open `store/useStore.ts`
2. Create a new store following the existing pattern:
   ```typescript
   export const useMyStore = create((set) => ({
     // state and actions
   }));
   ```

### Adding New API Hooks
1. Open `hooks/useApi.ts`
2. Create query or mutation hooks:
   ```typescript
   export const useMyData = () => {
     return useQuery({
       queryKey: ['myData'],
       queryFn: async () => {
         const { data } = await api.get('/my-endpoint');
         return data;
       },
     });
   };
   ```

## 📦 Build for Production

### Create a production build:

```bash
# For Android
npx expo build:android

# For iOS
npx expo build:ios

# Using EAS (Expo Application Services) - Recommended
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

## 🐛 Troubleshooting

### Metro bundler issues
```bash
npm start -- --clear
```

### iOS Simulator not opening
```bash
npx expo run:ios
```

### Android build errors
```bash
cd android && ./gradlew clean && cd ..
npm start
```

### NativeWind styles not applying
Ensure `global.css` is imported in `app/_layout.tsx` and Babel is configured correctly.

## 📖 Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router Documentation](https://expo.github.io/router/)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [TanStack Query Documentation](https://tanstack.com/query/)
- [NativeWind Documentation](https://www.nativewind.dev/)
- [React Native Documentation](https://reactnative.dev/)

## 🤝 Contributing

Feel free to open issues and pull requests!

## 📄 License

MIT

---

**Happy Coding! 🎉**

