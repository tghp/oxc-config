const isPascalCase = name => /^[A-Z][A-Za-z0-9]*$/.test(name);

export default {
  meta: {
    name: 'no-inline-react-props',
    messages: {
      noInlinePropsType:
        'Prefer using named props types instead of inline object types for React component props. Define a named props type or interface and reference it here. e.g. {{suggestedPropsType}}',
    },
  },
  defaultOptions: [],
  create(context) {
    /**
     * Returns true if this looks like a React component:
     * - Function or arrow function whose name is PascalCase
     */
    const isProbablyComponent = node => {
      const parent = node.parent;

      // function Component() {}
      if (
        node.type === 'FunctionDeclaration' &&
        node.id &&
        isPascalCase(node.id.name)
      ) {
        return true;
      }

      // const Component = () => {}
      if (
        node.type === 'ArrowFunctionExpression' &&
        parent &&
        parent.type === 'VariableDeclarator' &&
        parent.id.type === 'Identifier' &&
        isPascalCase(parent.id.name)
      ) {
        return true;
      }

      return false;
    };

    // Check all parameters for inline object type literals
    const checkParams = node => {
      for (const param of node.params) {
        if (
          param.type === 'ObjectPattern' &&
          param.typeAnnotation &&
          param.typeAnnotation.type === 'TSTypeAnnotation' &&
          param.typeAnnotation.typeAnnotation.type === 'TSTypeLiteral'
        ) {
          let suggestedPropsType = 'ExampleComponentProps';

          if (param.parent?.type === 'FunctionDeclaration') {
            let name = param.parent.id.name;
            name = name.charAt(0).toUpperCase() + name.slice(1);

            suggestedPropsType = `${name}Props`;
          } else if (
            param.parent?.type === 'ArrowFunctionExpression' &&
            param.parent.parent?.type === 'VariableDeclarator'
          ) {
            let name = param.parent.parent.id.name;
            name = name.charAt(0).toUpperCase() + name.slice(1);

            suggestedPropsType = `${name}Props`;
          }

          context.report({
            node: param.typeAnnotation,
            messageId: 'noInlinePropsType',
            data: {
              suggestedPropsType,
            },
          });
        }
      }
    };

    return {
      FunctionDeclaration(node) {
        if (!isProbablyComponent(node)) {
          return;
        }

        checkParams(node);
      },
      ArrowFunctionExpression(node) {
        if (!isProbablyComponent(node)) {
          return;
        }

        checkParams(node);
      },
    };
  },
};
