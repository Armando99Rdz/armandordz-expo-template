// Reexport the native module. On web, it will be resolved to SecretsModule.web.ts
// and on native platforms to SecretsModule.ts
export { default } from './src/SecretsModule';
export { default as SecretsModuleView } from './src/SecretsModuleView';
export * from  './src/SecretsModule.types';
