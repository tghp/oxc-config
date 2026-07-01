/** @type {import('oxfmt').OxfmtConfig} */
export default {
  arrowParens: 'avoid',
  ignorePatterns: [
    '*.gen.ts',
    '**/.agents/**',
    '**/.claude/**',
    '**/.next/**',
    '**/.turbo/**',
    '**/_generated/**',
    '**/build/**',
    '**/coverage/**',
    '**/dist/**',
    '**/docs/**',
    '**/drizzle/**',
    '**/lint/**',
  ],
  singleQuote: true,
  sortImports: {},
  sortTailwindcss: {
    functions: ['cn'],
  },
};
