import { AndroidConfig, ConfigPlugin, withAndroidManifest } from 'expo/config-plugins';
import pluginsUtils from './pluginsUtils';


/**
 * Expo Plugin modifies AndroidManifest.xml
 */

const withManifestPlugin: ConfigPlugin = config => {
  config = withAndroidManifest(config, config => {
    const mainApplication = AndroidConfig.Manifest.getMainApplicationOrThrow(config.modResults);
    
    if (mainApplication) {

      // NewPOS
      // <uses-library android:name="com.pos.device" android:required="true" />
      if (!mainApplication['uses-library']) {
        mainApplication['uses-library'] = [];
      }
      mainApplication['uses-library'].push({ $: { "android:name": 'com.pos.device', "android:required": "true" }, })


      
      if (!mainApplication['meta-data']) { 
        mainApplication['meta-data'] = [];
      }
      mainApplication['meta-data'].push({
        $: { // Fake secret key
          'android:name': 'SECRET_KEY',
          'android:value': pluginsUtils.generateKeyBase64(32),
        },
      });
    }

    console.log(` ✅ [Plugin:withManifestPlugin] done!`)

    return config;
  });
  return config;
};

export default withManifestPlugin;
