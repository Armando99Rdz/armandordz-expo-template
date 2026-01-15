// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: [
      'dist/*',
      'plugins/**',
    ],
    rules: {
      "import/order": "off", // Use  .vscode/settings.json "editor.codeActionsOnSave"."source.organizeImports" = "never"
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/constants', '**/constants.ts'],
              importNames: [
                'ANDROID_KEYSTORE_ALIAS',
                'ANDROID_KEYSTORE_PASS',
                'API_BASE_URL',
                'API2_BASE_URL',
                'SYMKEY',
                'SYMKEY2',
                'SSL_DOMAINS_CONFIG',
              ],
              message: '❌ Secret constant! No permitido en runtime'
            }
          ]
        }
      ],
    },
  },
]);
