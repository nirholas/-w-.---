import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["src/**/*.js", "test/**/*.js"],
    languageOptions: {
      ecmaVersion: 2017,
      sourceType: "module",
      globals: globals.es2015
    },
    rules: {
      "no-cond-assign": 0,
      "no-constant-condition": 0
    }
  },
  {
    files: ["test/**/*.js"],
    languageOptions: {
      globals: {...globals.node, ...globals.mocha}
    },
    rules: {
      "no-sparse-arrays": 0
    }
  }
];
