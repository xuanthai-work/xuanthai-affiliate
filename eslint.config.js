import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default [
  { ignores: ['dist/', '.astro/', 'docs/', '.remember/', '.claude/'] },
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
];
