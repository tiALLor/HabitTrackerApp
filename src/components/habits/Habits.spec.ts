import { describe, it, expect } from 'vitest';

import { mount } from '@vue/test-utils';
import HabitItem from './HabitItem.vue';

describe('HabitItem', () => {
  it('HabitItem renders correctly', () => {
    const mockHabit = {
      id: '1uuid',
      name: 'morning run',
      isActive: true,
      targetPerWeek: 3,
      iconUrl: '',
    };
    const wrapper = mount(HabitItem, { props: { habit: mockHabit } });
    expect(wrapper.text()).toContain('MORNING RUN');
    expect(wrapper.text()).toContain('Delete');
  });
});
