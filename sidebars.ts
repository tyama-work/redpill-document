import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * Manual sidebar — one ordered tree mirroring the RED PILL pipeline.
 * Add a doc by creating the .md file under docs/ and listing its id here.
 */
const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    'quick-start',
    {
      type: 'category',
      label: 'Concepts',
      collapsed: false,
      items: [
        'concepts/scheduler',
        'concepts/strategy-and-lanes',
        {
          type: 'category',
          label: 'Stage',
          link: {type: 'doc', id: 'concepts/stage/overview'},
          items: [
            'concepts/stage/transform-stages',
            'concepts/stage/detect-stages',
            'concepts/stage/special-stages',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Components',
      link: {type: 'doc', id: 'components/overview'},
      items: [
        'components/settings',
        'components/fetcher',
        'components/indicator',
        'components/market-analyzer',
        'components/decision-maker',
        'components/broker',
        'components/portfolio',
        'components/bank',
        'components/stats',
        'components/ask-ai',
        'components/news',
      ],
    },
  ],
};

export default sidebars;
