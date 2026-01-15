import { ANDROID_KEYSTORE_ALIAS, ANDROID_KEYSTORE_PASS } from '@/constants';
import { ConfigPlugin, withAppBuildGradle } from 'expo/config-plugins';
import path from 'path';

/**
 * Expo Plugin modifies build.gradle app
 */

const DEPENDENCIES = `
  // Dependencies injected from ExpoPlugin (plugins/withBuildGradlePlugin.ts)
`;

const ANDROID_SIGNING_CONFIG = {
  alias: ANDROID_KEYSTORE_ALIAS,
  storePass: ANDROID_KEYSTORE_PASS,
  keyPass: ANDROID_KEYSTORE_PASS,
  keystorePath: path.join(__dirname, '../ext-assets/signing/release.jks')
}

const withBuildGradlePlugin: ConfigPlugin = config => {
  // VALIDATE PLUGIN REQUIRED CONSTANTS
  if (!ANDROID_KEYSTORE_ALIAS || !ANDROID_KEYSTORE_PASS)
    throw new Error('❌ [Plugin:withBuildGradlePlugin] Required constants not provided. Open @/constants.ts.')

  config = withAppBuildGradle(config, async config => {
    const appBuildGradle = config.modResults;
    
    // ANDROID DEPENDENCIES
    if (!appBuildGradle.contents.includes(DEPENDENCIES)) {
      appBuildGradle.contents = appBuildGradle.contents.replace(
        /dependencies\s?{([\s\S]*?)}/,
        (match) => match.replace("dependencies {", `dependencies {${DEPENDENCIES}`)
      );
    }

    // ANDROID SIGNING CONFIG  
    const releaseBlock = `
        release {
          storeFile file('${ANDROID_SIGNING_CONFIG.keystorePath}')
          storePassword '${ANDROID_SIGNING_CONFIG.storePass}'
          keyAlias '${ANDROID_SIGNING_CONFIG.alias}'
          keyPassword '${ANDROID_SIGNING_CONFIG.keyPass}'
        }`;
    config.modResults.contents = config.modResults.contents.replace(
      /signingConfigs \{([\s\S]*?)\}/, // Modify existing signingConfigs without removing debug
      (match) => {
        if (/release \{/.test(match)) return match.replace(/release \{([\s\S]*?)\}/, releaseBlock);
        return match.trim() + releaseBlock;
      }
    );
    config.modResults.contents = config.modResults.contents.replace(
      /buildTypes \{([\s\S]*?)release \{([\s\S]*?)signingConfig signingConfigs\.debug/, // Ensure release config uses signingConfigs.release
      `buildTypes { $1release { $2signingConfig signingConfigs.release`
    );

    console.log(` ✅ [Plugin:withBuildGradlePlugin] done!`)
    return config;
  });

  return config;
};

export default withBuildGradlePlugin;
