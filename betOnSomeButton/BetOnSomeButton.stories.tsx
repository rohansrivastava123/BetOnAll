import type { Meta, StoryObj } from '@storybook/react';

import type { BetOnSomeButtonProps } from './BetOnSomeButton';
import { BetOnSomeButton } from './BetOnSomeButton';

const args: BetOnSomeButtonProps = {
  disabled: false,
  side: 'left',
  onClick: () => {},
};

export default {
  title: 'BetOnSomeButton',
  component: BetOnSomeButton,
  parameters: {
    layout: 'centered',
    status: {
      type: 'beta',
    },
  },
  args,
} as Meta<typeof BetOnSomeButton>;

const Template: StoryObj<typeof BetOnSomeButton> = {
  render: (args) => {
    return (
      <div data-testid="bet-on-some-button-wrapper" style={{ display: 'inline-block', padding: 5 }}>
        <BetOnSomeButton {...args} />
      </div>
    );
  },
};

export const Regular = Template;
