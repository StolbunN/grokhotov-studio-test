// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt(
  // Your custom configs here
  {
  rules: {
    semi: ["warn"],
    quotes: ["error", "double"],
    "no-unused-vars": "warn",
    "vue/multi-word-component-names": "off"
  }
}
);
