import { DEBUG, PROD, SSL_DOMAINS_CONFIG } from '@/constants';
import { Paths } from '@expo/config-plugins/build/android';
import { AndroidConfig, ConfigPlugin, withAndroidManifest } from 'expo/config-plugins';
import fs from 'fs';
import path from 'path';
import pluginsUtils from './pluginsUtils';
import { SSLPinningExpoPluginConfig } from './types';

/**
 ** ¡IMPORTANT! 
 *  Since Android API 24 (Android 7.0	N):
 *  SSL pinning can be configure via the res/xml/network_security_config.xml
 * 
 *  See @/constants.ts file if you need modify SSL domain cert pins.
 */


const withSSLPinningPlugin: ConfigPlugin = config => {
  const sslDomainsConfig: SSLPinningExpoPluginConfig = {};
  for (const k of Object.keys(SSL_DOMAINS_CONFIG)) {
    sslDomainsConfig[k] = {
      pins: SSL_DOMAINS_CONFIG[k as keyof typeof SSL_DOMAINS_CONFIG],
      includeSubdomains: 'true',
    }
  }

  if (!PROD || DEBUG) {
    /**
     * NOTE: SSL Pinning config can be affect Metro Server conection,
     *       this lines includes local domains to prevent this issue.
     */
    sslDomainsConfig['127.0.0.1'] = { includeSubdomains: 'true', pins: [], cleartextTrafficPermitted: 'true' }
    sslDomainsConfig['10.0.0.1'] = { includeSubdomains: 'true', pins: [], cleartextTrafficPermitted: 'true' }
    sslDomainsConfig['10.0.2.2'] = { includeSubdomains: 'true', pins: [], cleartextTrafficPermitted: 'true' }
    sslDomainsConfig['localhost'] = { includeSubdomains: 'true', pins: [], cleartextTrafficPermitted: 'true' }
  }

  return withAndroidManifest(config, async (config) => {
    // build xml content
    const xml = pluginsUtils.buildNetworkSecurityConfigXml(sslDomainsConfig);

    if (!Object.keys(sslDomainsConfig).length) {
      console.log(`   ⚠️ SSL Pinning config not provided.`)
    }

    // target path in android resources
    const resXmlDir = path.join(await Paths.getResourceFolderAsync(config.modRequest.projectRoot), 'xml');
    const destPath = path.join(resXmlDir, 'network_security_config.xml');

    // ensure dir exists and write file
    await fs.promises.mkdir(resXmlDir, { recursive: true });
    await fs.promises.writeFile(destPath, xml, 'utf8');

    // inject manifest attribute
    const mainApplication = AndroidConfig.Manifest.getMainApplicationOrThrow(config.modResults);
    mainApplication.$ = mainApplication.$ || {};
    mainApplication.$['android:networkSecurityConfig'] = '@xml/network_security_config';

    console.log(` ✅ [Plugin:withSSLPinningPlugin] SSL domains: ${Object.keys(sslDomainsConfig).join(',')}`)
    return config;
  });
};

export default withSSLPinningPlugin;
