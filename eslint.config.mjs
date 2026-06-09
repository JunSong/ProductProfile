import nextConfig from "eslint-config-next";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextConfig,
  ...nextTypescript,
  {
    ignores: [".next/**", "out/**", "node_modules/**", "public/assets/**"]
  }
];

export default eslintConfig;
