const js = require('@eslint/js');
const globals = require('globals');

// Functions campaign-logic.js puts on `window` for renderer.js (plain <script> tags, no bundler)
const campaignLogicGlobals = Object.fromEntries([
  'createCampaignRetry', 'escapeHtml', 'isSubOnlyDrop', 'farmableDrops', 'isCampaignFinished', 'isCampaignBadgeOrQuest',
  'validateCampaign', 'sortCampaignsByPriority', 'pickTrackedDrop', 'isDropClaimable', 'isClaimSuccessStatus', 'createProgressMonitor', 'needsAccountLink', 'remainingMinutes', 'slackMinutes', 'campaignFeasibility', 'shouldPreempt'
].map(name => [name, 'readonly']));

module.exports = [
  {
    ignores: ['dist/**', 'node_modules/**']
  },
  js.configs.recommended,
  {
    files: ['src/main.js', 'src/preload.js', 'src/*-manager.js', 'src/url-policy.js', 'src/selftest.js', 'src/file-logger.js', 'src/updater.js', 'test/**/*.js', 'eslint.config.js'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'commonjs',
      globals: { ...globals.node }
    }
  },
  {
    files: ['src/campaign-logic.js', 'src/progress-monitor.js', 'src/campaign-retry.js'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'script',
      globals: { ...globals.browser, module: 'readonly' }
    }
  },
  {
    files: ['src/renderer.js'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'script',
      globals: { ...globals.browser, ...campaignLogicGlobals }
    }
  },
  {
    rules: {
      'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none' }],
      'no-empty': ['error', { allowEmptyCatch: true }]
    }
  }
];
