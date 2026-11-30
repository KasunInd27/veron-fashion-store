import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // ResilientImage deliberately renders a plain <img> so it can swap in the branded
    // placeholder on error and keep the approved markup. next/image is a separate,
    // later decision, so this rule is turned off for this one file only.
    files: ['src/components/ResilientImage.tsx'],
    rules: {
      '@next/next/no-img-element': 'off',
    },
  },
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // Legacy Vite build output (git-ignored; not part of the Next.js app).
    'dist/**',
    // Standalone Node QA scripts (Chrome DevTools Protocol, no React). Several of
    // these folders are read-only baseline evidence and must not be edited.
    'qa/**',
  ]),
]);

export default eslintConfig;
