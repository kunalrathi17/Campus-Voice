import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.iiitn.campusvoice',
  appName: 'Campus Voice',
  webDir: 'dist',
  plugins: {
    GoogleAuth: {
      scopes: ['profile', 'email'],
      serverClientId: '791187421508-ipi92ima7gde5v04lrscad8k1un2gd4t.apps.googleusercontent.com', // Your Web Client ID goes here
      forceCodeForRefreshToken: true,
    },
  },
};

export default config;
