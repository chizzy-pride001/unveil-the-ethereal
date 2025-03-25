
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.9a2c77166eee43cf95b6d484771fc1bc',
  appName: 'unveil-the-ethereal',
  webDir: 'dist',
  server: {
    url: 'https://9a2c7716-6eee-43cf-95b6-d484771fc1bc.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  android: {
    buildOptions: {
      keystorePath: undefined,
      keystoreAlias: undefined,
      keystorePassword: undefined,
      keystoreAliasPassword: undefined,
      releaseType: undefined,
    }
  }
};

export default config;
