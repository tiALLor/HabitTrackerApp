import { describe, it, expect } from 'vitest';
import {
  computeDateList,
  getPickerDates,
} from '@/components/tracker/DatePicker';
import { format, subDays } from 'date-fns';
import { mount } from '@vue/test-utils';
import DatePickerItem from '@/components/tracker/DatePickerItem.vue';

describe('DatePicker data', () => {
  it('DatePicker data are generated correctly with past day date', () => {
    const result = computeDateList('2025-04-01').map(date =>
      format(date, 'yyyy-MM-dd')
    );
    expect(result.length).toBe(7);
    expect(result).toEqual([
      '2025-03-27',
      '2025-03-28',
      '2025-03-29',
      '2025-03-30',
      '2025-03-31',
      '2025-04-01',
      '2025-04-02',
    ]);
  });
  it('DatePicker data are generated correctly with todays date', () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const result = computeDateList(today);

    expect(result.length).toBe(7);
    for (let i = 0; i >= 6; i++) {
      const date = subDays(new Date(), i);
      expect(result).toContain(date);
    }
  });
});

describe('pickerDates data', () => {
  it('Dates data in pickerDates are generated correctly', () => {
    const mockDates: Date[] = [new Date('2024-04-15'), new Date('2024-04-16')];
    const result = getPickerDates(mockDates);

    expect(result).toEqual([
      {
        date: '15-04',
        weekDay: 'Mon',
        fullDate: '2024-04-15',
      },
      {
        date: '16-04',
        weekDay: 'Tue',
        fullDate: '2024-04-16',
      },
    ]);
  });
  it('Dates data in picker are displayed correctly', () => {
    const wrapper = mount(DatePickerItem, { props: { date: '2025-04-17' } });
    expect(wrapper.text()).toContain('16-04');
    expect(wrapper.text()).toContain('Tue');
  });
});
