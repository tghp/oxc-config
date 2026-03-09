import noInlineReactProps from './no-inline-react-props.js';

const plugin = {
  meta: {
    name: 'custom',
    type: 'suggestion',
    docs: {
      description:
        'Disallow inline object type literals in React component parameter lists; prefer named props types instead.',
    },
    schema: [], // no options
  },
  rules: {
    'no-inline-react-props': noInlineReactProps,
  },
};

export default plugin;
