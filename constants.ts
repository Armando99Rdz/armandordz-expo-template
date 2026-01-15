/**
 * *  __________________________________________
 * * |          Public Constants                |
 * *  ------------------------------------------
 * 
 * Valores de uso global accesibles en tiempo de
 * ejecución y/o compilación representan bajo riesgo
 * su acceso legible por terceros.
 */
export const PROD = false;
export const DEBUG = true;

export const VERSION = '1.0.0'
export const VERSION_CODE = 1;
export const APP_ID = 'xyz.armandordz.expotemplate'
export const APPLE_TEAM = 'XYZARMANDORDZEXPOTEMPLATE'



/**
 * *  __________________________________________
 * * |          Secrets Constants               |
 * *  ------------------------------------------
 * 
 * Valores de uso privado accesibles exclusivamente
 * en tiempo de compilación (app.config.ts, ExpoPlugin's, etc).
 * Su acceso legible por terceros representa alto riesgo.
 * 
 * Agregar nuevas variables sensibles a Eslint
 * como "no-restricted-imports" en eslint.config.js.
 */

export const ANDROID_KEYSTORE_ALIAS = 'toditonewespo'
export const ANDROID_KEYSTORE_PASS = '@#4RM4ND07RD2'

export const API_BASE_URL = PROD ? 'https://get.geojs.io/' : 'https://get.geojs.io/';
export const API2_BASE_URL = 'https://www.qa.baseapiurl.com';
export const SYMKEY = 'Ca9HUgdUK97S7/W5eHIJ+sbu/uX/mAL4vpukFMzFPmg=';
export const SYMKEY2 = 'J/Qmm64yMn/xdWXBif9hzI34mjmV07NmI92sN7MNTy8=';

export const SSL_DOMAINS_CONFIG = {
  'apiurl.com': ['BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB=','BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB='],
  'geojs.io': ['sc49Ed8vrJtvW74vSeCFMaMtOH0W6m5BrAG3/X7MQxM=','dRwJjaBGo2bSMH7E3dzkHIRAvyLES7aSxRPx8crB4NE='],
}
