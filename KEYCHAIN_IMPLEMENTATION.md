# React Native Keychain Implementation

## 🔐 Secure Token Storage with Keychain

Your app now uses **React Native Keychain** for secure, encrypted token storage - the most secure option available!

---

## 📦 What Changed

### **Before (AsyncStorage):**
```typescript
// Tokens stored in plain text
await AsyncStorage.setItem('token', accessToken);
```

### **After (Keychain):**
```typescript
// Tokens encrypted and secured
await Keychain.setInternetCredentials(
  'com.yourapp.auth.access',
  'username',
  accessToken  // Encrypted automatically
);
```

---

## 🔒 Security Comparison

| Method | Security | Encryption | Biometric | Best For |
|--------|----------|------------|-----------|----------|
| **AsyncStorage** | ⭐ Basic | ❌ Plain text | ❌ No | Non-sensitive data |
| **Expo SecureStore** | ⭐⭐ Good | ✅ Encrypted | ✅ Yes | Expo projects |
| **React Native Keychain** | ⭐⭐⭐ Best | ✅ Hardware | ✅ Yes | Most secure |

### **Keychain Advantages:**
✅ **Hardware-backed encryption** (iOS Keychain, Android Keystore)  
✅ **Biometric authentication** support  
✅ **OS-level security** (can't be easily hacked)  
✅ **Auto-cleared on app uninstall**  
✅ **Resistant to root/jailbreak** (on iOS)  
✅ **No plain text storage** ever  

---

## 🎯 How It Works

### **iOS:**
```
React Native Keychain
  ↓
Keychain Services (iOS SDK)
  ↓
Hardware Security Module
  ↓
Encrypted token storage
```

### **Android:**
```
React Native Keychain
  ↓
Android Keystore
  ↓
Hardware Security Module (if available)
  ↓
Encrypted token storage
```

---

## 📝 Implementation Details

### **Storage Service (`lib/storage.ts`)**

```typescript
// Save tokens securely
async saveTokens(accessToken: string, refreshToken: string) {
  await Keychain.setInternetCredentials(
    'com.yourapp.auth.access',  // Service name
    'token_identifier',           // Username (identifier)
    accessToken                   // Password (actual token) - ENCRYPTED
  );
}

// Retrieve tokens securely
async getAccessToken(): Promise<string | null> {
  const credentials = await Keychain.getInternetCredentials(
    'com.yourapp.auth.access'
  );
  return credentials?.password;  // Decrypted automatically
}
```

---

## 🔧 Keychain Methods Used

### **1. setInternetCredentials**
```typescript
await Keychain.setInternetCredentials(
  server,        // Service identifier
  username,      // Key name
  password       // Value to encrypt
);
```
**Usage:** Save encrypted tokens  
**Storage:** iOS Keychain / Android Keystore

---

### **2. getInternetCredentials**
```typescript
const credentials = await Keychain.getInternetCredentials(server);
// Returns: { username, password }
```
**Usage:** Retrieve encrypted tokens  
**Auto-decrypt:** Password is automatically decrypted

---

### **3. resetInternetCredentials**
```typescript
await Keychain.resetInternetCredentials(server);
```
**Usage:** Delete tokens from Keychain  
**Clears:** All credentials for that service

---

## 🔐 Security Features

### **Automatic Encryption:**
```
Input:  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                    ↓
        Keychain encryption
                    ↓
Output: "0x8A9F2C1D4E6B3A7F9..."
        [Encrypted blob]
```

### **Biometric Access (Optional):**
```typescript
// Enable biometric authentication for tokens
const options = {
  accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
  authenticationPrompt: {
    title: 'Authenticate',
    subtitle: 'Use biometric to access tokens',
    cancel: 'Cancel'
  }
};

await Keychain.setInternetCredentials(
  server,
  username,
  password,
  options
);
```

---

## 📱 Platform Differences

### **iOS:**
- Uses **Keychain Services**
- Hardware-backed encryption
- iCloud Keychain sync (optional)
- Face ID / Touch ID support
- Cleared on app uninstall
- Survives app reinstall (optional)

### **Android:**
- Uses **Android Keystore**
- Software or hardware-backed (if available)
- Biometric authentication (Face, Fingerprint)
- Cleared on app uninstall
- Requires device security (PIN/Pattern)

---

## 🧪 Testing

### **Test Token Storage:**
```bash
# 1. Login to your app
# 2. Check iOS Simulator Keychain (for iOS):
#    - Open Keychain Access app
#    - Search for "com.yourapp.auth"
#    - See encrypted tokens

# 3. Check Android Keystore (for Android):
#    - Not accessible via UI (security feature)
#    - Use adb logcat to verify

# 4. App DevTools:
#    - In code, add: console.log(await tokenService.getAllCredentials())
```

### **Test Token Retrieval:**
```typescript
// In any component
useEffect(() => {
  const checkTokens = async () => {
    const credentials = await tokenService.getAllCredentials();
    console.log('Has tokens:', credentials);
    // Output: { hasAccessToken: true, hasRefreshToken: true, hasUser: true }
  };
  checkTokens();
}, []);
```

---

## 🎯 Migration from AsyncStorage

If you already have tokens in AsyncStorage, migrate them:

```typescript
// One-time migration function
export const migrateToKeychain = async () => {
  const { AsyncStorage } = require('@react-native-async-storage/async-storage');
  
  try {
    // Check if already migrated
    const migrated = await AsyncStorage.getItem('@keychain_migrated');
    if (migrated) return;

    // Get old tokens from AsyncStorage
    const accessToken = await AsyncStorage.getItem('@auth/access_token');
    const refreshToken = await AsyncStorage.getItem('@auth/refresh_token');

    if (accessToken && refreshToken) {
      // Save to Keychain
      await tokenService.saveTokens(accessToken, refreshToken);
      
      // Clear AsyncStorage
      await AsyncStorage.multiRemove([
        '@auth/access_token',
        '@auth/refresh_token'
      ]);
      
      // Mark as migrated
      await AsyncStorage.setItem('@keychain_migrated', 'true');
      
      console.log('✅ Migrated tokens to Keychain');
    }
  } catch (error) {
    console.error('Migration failed:', error);
  }
};

// Call on app start
await migrateToKeychain();
```

---

## 🔐 Advanced Features

### **1. Biometric Authentication for Tokens:**

```typescript
import * as Keychain from 'react-native-keychain';
import { Platform } from 'react-native';

// Save token with biometric protection
const options: Keychain.Options = {
  accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
  authenticationPrompt: {
    title: 'Login to your account',
    subtitle: 'Use biometric to access tokens',
    cancel: 'Cancel',
  },
  showModal: true,
};

// iOS specific
if (Platform.OS === 'ios') {
  options.accessible = Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY;
}

await Keychain.setInternetCredentials(
  'com.yourapp.auth.access',
  'token',
  accessToken,
  options
);

// Retrieve with biometric check
const credentials = await Keychain.getInternetCredentials(
  'com.yourapp.auth.access',
  {
    authenticationPrompt: {
      title: 'Authenticate',
      subtitle: 'Access your account',
    }
  }
);
```

---

### **2. Token Access Control Levels:**

```typescript
// Set accessibility level
const options = {
  accessible: Keychain.ACCESSIBLE.ALWAYS,  // Accessible anytime
  
  // OR
  
  accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,  // Only when device unlocked
  
  // OR
  
  accessible: Keychain.ACCESSIBLE.WHEN_PASSCODE_SET_THIS_DEVICE_ONLY,  // Only this device
};
```

**Options:**
- `ALWAYS` - Accessible anytime (less secure)
- `WHEN_UNLOCKED` - Only when device unlocked
- `AFTER_FIRST_UNLOCK` - After first unlock since boot
- `WHEN_PASSCODE_SET_THIS_DEVICE_ONLY` - Only this device

---

### **3. Multiple Keychains:**

```typescript
// Different service names for different purposes
const PRODUCTION_KEYCHAIN = 'com.yourapp.auth.prod';
const STAGING_KEYCHAIN = 'com.yourapp.auth.staging';
const DEV_KEYCHAIN = 'com.yourapp.auth.dev';

// Swap based on environment
const SERVICE = __DEV__ ? DEV_KEYCHAIN : PRODUCTION_KEYCHAIN;
await Keychain.setInternetCredentials(SERVICE, key, value);
```

---

## 🎓 For Android Developers

### **Android Keystore Equivalent:**
```kotlin
// Android native way
val keyGenerator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
val keyGenParameterSpec = KeyGenParameterSpec.Builder(
    "alias",
    KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT
)
    .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
    .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
    .build()

keyGenerator.init(keyGenParameterSpec)
keyGenerator.generateKey()

val cipher = Cipher.getInstance("AES/GCM/NoPadding")
cipher.init(Cipher.ENCRYPT_MODE, secretKey)
```

### **React Native Way (Much Easier!):**
```typescript
// One line to save encrypted token
await Keychain.setInternetCredentials(server, username, password);
```

---

## 🐛 Common Issues & Solutions

### **Issue: "Unable to access Keychain"**
**Cause:** App hasn't requested Keychain access permission  
**Solution:** Permission granted automatically on first use

---

### **Issue: "Keychain items not persisting"**
**Cause:** Wrong accessibility level or keys cleared  
**Solution:** Check accessibility options

---

### **Issue: "Biometric not working"**
**Cause:** Device doesn't support biometrics or not enrolled  
**Solution:** Fallback to passcode or skip biometric

---

### **Issue: "Different keys on iOS vs Android"**
**Cause:** Platform differences  
**Solution:** Already handled in implementation (service name is cross-platform)

---

## 📚 Best Practices

### ✅ **Do:**
- Store sensitive data (tokens, passwords) in Keychain
- Use unique service identifiers
- Clear Keychain on logout
- Use biometric for extra security
- Test on physical devices (iOS Keychain works differently on simulator)

### ❌ **Don't:**
- Store non-sensitive data in Keychain (use AsyncStorage)
- Use Keychain for large amounts of data (use files)
- Share Keychain across unrelated apps
- Forget to clear Keychain on logout

---

## 🔄 Usage Example

### **Login with Keychain Storage:**
```typescript
const loginMutation = useLogin();

// This now saves tokens to Keychain automatically
await loginMutation.mutateAsync({ email, password });

// Tokens are encrypted and stored securely
// Access via: await tokenService.getAccessToken()
```

### **Check if User Has Tokens:**
```typescript
const hasCredentials = await tokenService.hasCredentials();
if (hasCredentials) {
  // User is logged in
} else {
  // Redirect to login
}
```

### **Clear All Tokens (Logout):**
```typescript
await tokenService.clearAll();  // Clears Keychain + AsyncStorage
```

---

## 🎉 Summary

**Your tokens are now stored with:**
- ✅ Hardware-backed encryption
- ✅ Biometric authentication support
- ✅ OS-level security
- ✅ Auto-cleared on app uninstall
- ✅ Resistant to root/jailbreak

**No code changes needed in your components!**  
The Keychain implementation is transparent to your UI code. Just use:
- `tokenService.saveTokens()` - Same API
- `tokenService.getAccessToken()` - Same API
- `tokenService.clearAll()` - Same API

**Everything works the same, just more secure! 🔐**

