/** @type {import("stylelint").Config} */
const config = {
  extends: ['stylelint-config-standard', 'stylelint-config-standard-scss'],
  ignoreFiles: ['src/styles/global.css'],
  rules: {
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['config', 'source', 'theme', 'utility', 'variant', 'custom-variant'],
      },
    ],
    'scss/at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['config', 'source', 'theme', 'utility', 'variant', 'custom-variant'],
      },
    ],
    'no-descending-specificity': null,
    'no-duplicate-selectors': null,
    'selector-class-pattern': null,
  },
}

export default config
