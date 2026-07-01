export default {
  arrowParens: 'avoid',
  ignorePatterns: [
    '*.gen.ts',
    '**/dist/**',
    '**/docs/**',
    '**/drizzle/**',
    '**/lint/**',
  ],
  singleQuote: true,
  sortImports: {},
  sortTailwindcss: {
    functions: ['cn'],
    stylesheet: 'web/src/styles.css',
  },
} as const;
