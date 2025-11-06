import * as Keychain from 'react-native-keychain';

// Storage keys
const STORAGE_KEYS = {
  ACCESS_TOKEN: '@auth/access_token',
  REFRESH_TOKEN: '@auth/refresh_token',
  USER: '@auth/user',
};

// Keychain service name (identifies your app's keychain entries)
const KEYCHAIN_SERVICE = 'com.yourapp.auth';

// ============================================
// TOKEN MANAGEMENT WITH KEYCHAIN
// ============================================

export const tokenService = {
  // Save tokens to Keychain (encrypted and secure)
  async saveTokens(accessToken: string, refreshToken: string) {
    try {
      // Save access token
      await Keychain.setGenericPassword(
        STORAGE_KEYS.ACCESS_TOKEN,
        accessToken,
        {
          service: `${KEYCHAIN_SERVICE}.access`,
        }
      );

      // Save refresh token
      await Keychain.setGenericPassword(
        STORAGE_KEYS.REFRESH_TOKEN,
        refreshToken,
        {
          service: `${KEYCHAIN_SERVICE}.refresh`,
        }
      );

      console.log('✅ Tokens saved to Keychain');
    } catch (error) {
      console.error('❌ Error saving tokens to Keychain:', error);
      throw error;
    }
  },

  // Get access token from Keychain
  async getAccessToken(): Promise<string | null> {
    try {
      const credentials = await Keychain.getGenericPassword({
        service: `${KEYCHAIN_SERVICE}.access`,
      });
      
      if (credentials && typeof credentials === 'object' && 'password' in credentials) {
        return credentials.password;
      }
      return null;
    } catch (error) {
      console.error('❌ Error getting access token:', error);
      return null;
    }
  },

  // Get refresh token from Keychain
  async getRefreshToken(): Promise<string | null> {
    try {
      const credentials = await Keychain.getGenericPassword({
        service: `${KEYCHAIN_SERVICE}.refresh`,
      });
      
      if (credentials && typeof credentials === 'object' && 'password' in credentials) {
        return credentials.password;
      }
      return null;
    } catch (error) {
      console.error('❌ Error getting refresh token:', error);
      return null;
    }
  },

  // Remove tokens from Keychain
  async removeTokens() {
    try {
      const deleted = await Keychain.resetGenericPassword({
        service: `${KEYCHAIN_SERVICE}.access`,
      });
      await Keychain.resetGenericPassword({
        service: `${KEYCHAIN_SERVICE}.refresh`,
      });
      console.log('✅ Tokens removed from Keychain', deleted);
    } catch (error) {
      console.error('❌ Error removing tokens:', error);
      // Continue even if error (tokens might not exist)
    }
  },

  // Save user data (stored in AsyncStorage as it's not sensitive)
  async saveUser(user: any) {
    try {
      // User data stored in AsyncStorage (not sensitive)
      const { AsyncStorage } = require('@react-native-async-storage/async-storage');
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user:', error);
      throw error;
    }
  },

  // Get user data from AsyncStorage
  async getUser(): Promise<any | null> {
    try {
      const { AsyncStorage } = require('@react-native-async-storage/async-storage');
      const user = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  // Remove user data from AsyncStorage
  async removeUser() {
    try {
      const { AsyncStorage } = require('@react-native-async-storage/async-storage');
      await AsyncStorage.removeItem(STORAGE_KEYS.USER);
    } catch (error) {
      console.error('Error removing user:', error);
      throw error;
    }
  },

  // Clear all auth data (both Keychain and AsyncStorage)
  async clearAll() {
    try {
      // Clear Keychain tokens
      await Keychain.resetGenericPassword({
        service: `${KEYCHAIN_SERVICE}.access`,
      }).catch(() => {});
      
      await Keychain.resetGenericPassword({
        service: `${KEYCHAIN_SERVICE}.refresh`,
      }).catch(() => {});
      
      // Clear AsyncStorage user data
      const { AsyncStorage } = require('@react-native-async-storage/async-storage');
      await AsyncStorage.removeItem(STORAGE_KEYS.USER);
      
      console.log('✅ All auth data cleared');
    } catch (error) {
      console.error('Error clearing auth data:', error);
    }
  },

  // Check if user has saved credentials
  async hasCredentials(): Promise<boolean> {
    try {
      const accessToken = await this.getAccessToken();
      return !!accessToken;
    } catch (error) {
      return false;
    }
  },

  // Get all keychain items (for debugging)
  async getAllCredentials() {
    try {
      const access = await this.getAccessToken();
      const refresh = await this.getRefreshToken();
      const user = await this.getUser();
      
      return {
        hasAccessToken: !!access,
        hasRefreshToken: !!refresh,
        hasUser: !!user,
      };
    } catch (error) {
      console.error('Error getting credentials:', error);
      return {
        hasAccessToken: false,
        hasRefreshToken: false,
        hasUser: false,
      };
    }
  },
};
