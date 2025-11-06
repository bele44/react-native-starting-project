# 🎯 Quick Start Guide

## What's Been Set Up

Your React Native app is now fully configured with:

✅ **Expo + Expo Router** - File-based routing system
✅ **Zustand** - State management (see `store/useStore.ts`)
✅ **TanStack React Query + Axios** - API calls (see `hooks/useApi.ts`)
✅ **NativeWind** - Tailwind CSS styling
✅ **TypeScript** - Type safety throughout

## 🚀 Start Developing

### 1. Start the development server:
```bash
npm start
```

### 2. Choose your platform:
- Press **i** for iOS Simulator
- Press **a** for Android Emulator  
- Scan QR code with **Expo Go** app on your phone

## 📱 What to Explore

### Tab 1 (Home): `app/(tabs)/index.tsx`
- **Zustand Counter**: Simple state management example
- **API Calls**: Fetching data with TanStack Query
- **NativeWind**: Tailwind CSS styling in action

### Tab 2 (Settings): `app/(tabs)/two.tsx`
- **User Authentication**: Login/logout with Zustand
- **App Settings**: Theme, language, notifications
- **State Persistence**: Cross-navigation state management

## 🔧 Key Files to Know

| File | Purpose |
|------|---------|
| `app/(tabs)/` | Your main screens |
| `store/useStore.ts` | Zustand state stores |
| `hooks/useApi.ts` | TanStack Query hooks |
| `lib/api.ts` | Axios configuration |
| `lib/queryClient.ts` | React Query setup |
| `components/` | Reusable UI components |

## 🎨 Styling with NativeWind

Use Tailwind classes directly on components:

```tsx
<View className="flex-1 bg-white dark:bg-gray-900">
  <Text className="text-2xl font-bold text-blue-500">
    Hello World
  </Text>
</View>
```

## 🌐 Connecting Your API

1. Open `lib/api.ts`
2. Change the `baseURL`:
```typescript
const api = axios.create({
  baseURL: 'https://your-api.com/api',
  // ...
});
```

## 📦 Adding New Features

### New Screen:
- Create file in `app/` (e.g., `profile.tsx`)
- Expo Router automatically handles routing

### New Store:
- Add to `store/useStore.ts`:
```typescript
export const useMyStore = create((set) => ({
  data: null,
  setData: (data) => set({ data }),
}));
```

### New API Hook:
- Add to `hooks/useApi.ts`:
```typescript
export const useMyData = () => {
  return useQuery({
    queryKey: ['myData'],
    queryFn: async () => {
      const { data } = await api.get('/endpoint');
      return data;
    },
  });
};
```

## 🐛 Common Issues

**Metro bundler cache issues:**
```bash
npm start -- --clear
```

**NativeWind styles not working:**
- Ensure `global.css` is imported in `app/_layout.tsx`
- Check `babel.config.js` has `nativewind/babel` plugin

**TypeScript errors:**
```bash
npx tsc --noEmit
```

## 📚 Documentation Links

- [Expo Docs](https://docs.expo.dev/)
- [Expo Router](https://expo.github.io/router/)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [TanStack Query](https://tanstack.com/query/)
- [NativeWind](https://www.nativewind.dev/)

## 🎉 Next Steps

1. **Customize the UI** - Update colors, fonts in `tailwind.config.js`
2. **Add Your API** - Connect to your backend in `lib/api.ts`
3. **Create Screens** - Add new pages in the `app/` directory
4. **Build Features** - Use the examples as templates
5. **Deploy** - Use `eas build` for production builds

---

**Happy Coding! 🚀**

For detailed information, see the main [README.md](./README.md)

