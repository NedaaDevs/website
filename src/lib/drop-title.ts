import { defineHastPlugin } from 'satteri';

// The page prints the frontmatter title; the doc's `# title` is a second h1.
export const dropTitle = () =>
  defineHastPlugin({
    name: 'drop-title',
    element: {
      filter: ['h1'],
      visit(node, ctx) {
        ctx.removeNode(node);
      },
    },
  });
