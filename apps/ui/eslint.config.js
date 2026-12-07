import config from '@battis/eslint';

export default [
  ...config,
  {
    languageOptions: {
      globals: {
        ...globals.browser
      }
    }
  }
];
