import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default [
  { ignores: ['dist/', '.astro/', 'docs/', '.remember/', '.claude/', 'public/meo/'] },
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
];
