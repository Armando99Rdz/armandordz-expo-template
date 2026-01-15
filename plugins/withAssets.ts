import { ConfigPlugin, withAndroidManifest } from 'expo/config-plugins';


/**
 * Expo Plugin modifies AndroidManifest.xml
 */

const withAssets: ConfigPlugin = config => {
  config = withAndroidManifest(config, async config => {
    

    // await pluginsUtils.copyDirFiles(fromPath, toPath)
    
    console.log(` ✅ [Plugin:withAssets] done!`)
    return config;
  });
  return config;
};

export default withAssets;
