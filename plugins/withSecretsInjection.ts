import { API2_BASE_URL, API_BASE_URL, SYMKEY, SYMKEY2 } from '@/constants';
import { ConfigPlugin, withAndroidManifest } from 'expo/config-plugins';
import fs from 'fs';
import path from 'path';
import pluginsUtils from './pluginsUtils';

/**
 * Expo Plugin that injects low-level c++ sensitive
 * values on native module "SecretsModule"
 * 
 * See @/constants.ts file if you need customize this secrets.
 */



const withSecretsInjection: ConfigPlugin = config => {
  // VALIDATE PLUGIN REQUIRED CONSTANTS
  if (!API_BASE_URL || !SYMKEY || !SYMKEY2)
      throw new Error('❌ [Plugin:withSecretsInjection] Required constants not provided. Open @/constants.ts.')

  const XOR_KEY = 0x55 /* 85 */

  config = withAndroidManifest(config, async config => {
    const cppFile = path.join(config.modRequest.projectRoot, 'modules/secrets-module/android/cpp/secrets.cpp');
    let content = fs.readFileSync(cppFile, "utf8");

    /**
     * ADD HERE YOUR SECRETS TO INJECT ON BUILD-TIME
     */
    content = content.replace(/\/\*>XOR_KEY\*\/[\s\S]*?\/\*XOR_KEY<\*\//, `/*>XOR_KEY*/ ${XOR_KEY} /*XOR_KEY<*/`); // Secrets encryption key 

    content = content.replace(
      /\/\*>API_BASE_URL\*\/[\s\S]*?\/\*API_BASE_URL<\*\//,
      `/*>API_BASE_URL*/ ${pluginsUtils.toCppXorHexStrArray(API_BASE_URL, XOR_KEY)} /*API_BASE_URL<*/`);
    content = content.replace(
      /\/\*>API2_BASE_URL\*\/[\s\S]*?\/\*API2_BASE_URL<\*\//,
      `/*>API2_BASE_URL*/ ${pluginsUtils.toCppXorHexStrArray(API2_BASE_URL, XOR_KEY)} /*API2_BASE_URL<*/`);
    content = content.replace(
      /\/\*>SYMKEY\*\/[\s\S]*?\/\*SYMKEY<\*\//,
      `/*>SYMKEY*/ ${pluginsUtils.toCppXorHexStrArray(SYMKEY, XOR_KEY)} /*SYMKEY<*/`);
    content = content.replace(
      /\/\*>SYMKEY2\*\/[\s\S]*?\/\*SYMKEY2<\*\//,
      `/*>SYMKEY2*/ ${pluginsUtils.toCppXorHexStrArray(SYMKEY2, XOR_KEY)} /*SYMKEY2<*/`);

    fs.writeFileSync(cppFile, content);

    console.log(` ✅ [Plugin:withSecretsInjection] done!`)
    return config;
  });

  return config;
};

export default withSecretsInjection;
