import 'tsx/cjs';
import fs from 'fs';
import { APP_ID, APPLE_TEAM, VERSION, DEBUG } from '@/constants';
import { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Armandordz.Xyz',
  slug: 'armandordzxyz',
  version: VERSION,
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'armandordzxyz',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  platforms: ['android', 'ios'],
  ios: {
    bundleIdentifier: APP_ID,
    appleTeamId: APPLE_TEAM,
    supportsTablet: true,
  },
  android: {
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png'
    },
    edgeToEdgeEnabled: true,
    predictiveBackGestureEnabled: false,
    version: VERSION,
    versionCode: 1,
    package: APP_ID,
    allowBackup: false,
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        image: './assets/images/splash-icon.png',
        imageWidth: 120,
        resizeMode: 'contain',
        backgroundColor: '#ffffff',
        dark: {
          backgroundColor: '#000000'
        }
      }
    ],
    ['expo-build-properties', {
      android: {
        enableMinifyInReleaseBuilds: !DEBUG, // code obfuscation
        enablePngCrunchInReleaseBuilds: !DEBUG, // png files optimization
        enableShrinkResourcesInReleaseBuilds: !DEBUG, // remove unused resources
        enableBundleCompression: false, // `false` -> startup faster, but higher space consumption
        usesCleartextTraffic: DEBUG, // `false`-> forces https
        extraProguardRules: fs.readFileSync('./ext-assets/extra-proguard-rules.pro', 'utf8'),
      },
      ios: { }
    }],
    ['react-native-edge-to-edge'],
    ['./plugins/withBuildGradlePlugin.ts'],
    ['./plugins/withManifestPlugin.ts'],
    ['./plugins/withSecretsInjection.ts'],
    ['./plugins/withSSLPinningPlugin.ts'],
    ['./plugins/withAssets.ts'],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  }
});