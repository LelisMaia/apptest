import eslintConfigPrettier from "eslint-config-prettier";

export default [
  {
    files: ["**/*.ts"],
    languageOptions: {
      sourceType: "module"
    },
    rules: {
      "no-console": "off"
    }
  },
  eslintConfigPrettier
];
