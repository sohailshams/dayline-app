import DateTimePicker from '@expo/ui/community/datetime-picker';
import {
  addDays,
  format,
  isAfter,
  isBefore,
  startOfDay,
  startOfToday,
  subDays,
} from 'date-fns';
import React, { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Text } from '@/components/ui/text';
import { ALL, MAX_RANGE_DAYS, TimelineFilters } from '@/lib/timeline-filters';
import { severities, urineColors } from '@/Types/Types';

// Such as "16 Dec 26"
const formatDay = (date: Date) => format(date, 'd MMM yy');

type Option<T extends string> = { value: T; label: string };

const typeOptions: Option<TimelineFilters['type']>[] = [
  { value: ALL, label: ALL },
  { value: 'urine', label: 'Urine' },
  { value: 'stool', label: 'Stool' },
];

const toOptions = <T extends string>(values: readonly T[]): Option<T>[] =>
  values.map((value) => ({ value, label: value }));

const colorOptions = toOptions([ALL, ...urineColors] as const);
const severityOptions = toOptions([ALL, ...severities] as const);
const bloodOptions = toOptions([ALL, 'Yes', 'No', 'Not sure'] as const);

type FilterSelectProps<T extends string> = {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
};

// Every filter uses this, so they all get the same width
// whatever their text, and long text is cut off instead of growing the field
const FilterField = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <View className="w-1/3 gap-1 px-1">
    <Text className="text-xs text-muted-foreground">{label}</Text>
    {children}
  </View>
);

const FilterSelect = <T extends string>({
  label,
  value,
  options,
  onChange,
}: FilterSelectProps<T>) => (
  <FilterField label={label}>
    <Select
      value={options.find((option) => option.value === value)}
      onValueChange={(option) => {
        if (option) onChange(option.value as T);
      }}
    >
      {/* py-1: the small size's 8px padding leaves too little room for the text */}
      <SelectTrigger size="sm" aria-label={label} className="w-full py-1">
        <SelectValue placeholder={ALL} className="flex-1 text-sm" />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            label={option.label}
          />
        ))}
      </SelectContent>
    </Select>
  </FilterField>
);

type TimelineFiltersBarProps = {
  filters: TimelineFilters;
  onChange: (filters: TimelineFilters) => void;
};

const TimelineFiltersBar = ({ filters, onChange }: TimelineFiltersBarProps) => {
  const [picker, setPicker] = useState<'from' | 'to' | null>(null);

  const update = (changes: Partial<TimelineFilters>) =>
    onChange({ ...filters, ...changes });

  // Moves the other date when needed, so the range stays valid for the API
  const changeFrom = (date: Date) => {
    const from = startOfDay(date);
    const latestTo = addDays(from, MAX_RANGE_DAYS - 1);
    let to = filters.to;
    // With no To the API uses now, which may be too far after From
    if (!to && isBefore(latestTo, startOfToday())) to = latestTo;
    if (to && isBefore(to, from)) to = from;
    if (to && isAfter(to, latestTo)) to = latestTo;
    update({ from, to });
  };

  const changeTo = (date: Date) => {
    const to = startOfDay(date);
    const earliestFrom = subDays(to, MAX_RANGE_DAYS - 1);
    let from = filters.from;
    if (from && isAfter(from, to)) from = to;
    if (from && isBefore(from, earliestFrom)) from = earliestFrom;
    update({ from, to });
  };

  const pickerDate =
    (picker === 'from' ? filters.from : filters.to) ?? new Date();

  const dateField = (which: 'from' | 'to') => {
    const value = filters[which];
    return (
      <FilterField key={which} label={which === 'from' ? 'From' : 'To'}>
        {/* Same height and padding as the select boxes */}
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-full justify-start px-3"
          onPress={() => setPicker(which)}
        >
          <Text
            numberOfLines={1}
            className={
              value
                ? 'text-sm font-normal'
                : 'text-sm font-normal text-muted-foreground'
            }
          >
            {value ? formatDay(value) : 'Select'}
          </Text>
        </Button>
      </FilterField>
    );
  };

  const fields = [
    dateField('from'),
    dateField('to'),
    <FilterSelect
      key="type"
      label="Type"
      value={filters.type}
      options={typeOptions}
      // Stool logs have no color, so drop the color filter
      onChange={(type) =>
        update({ type, color: type === 'urine' ? filters.color : ALL })
      }
    />,
    filters.type === 'urine' ? (
      <FilterSelect
        key="color"
        label="Color"
        value={filters.color}
        options={colorOptions}
        onChange={(color) => update({ color })}
      />
    ) : null,
    <FilterSelect
      key="difficulty"
      label="Difficulty"
      value={filters.difficulty}
      options={severityOptions}
      onChange={(difficulty) => update({ difficulty })}
    />,
    <FilterSelect
      key="painLevel"
      label="Pain level"
      value={filters.painLevel}
      options={severityOptions}
      onChange={(painLevel) => update({ painLevel })}
    />,
    <FilterSelect
      key="bloodVisible"
      label="Blood seen"
      value={filters.bloodVisible}
      options={bloodOptions}
      onChange={(bloodVisible) => update({ bloodVisible })}
    />,
  ];

  return (
    <View className="px-4 pt-4">
      {/* A grid of 3: each field is a third wide, so the rest wrap to the next row.
          px-1 on each field and -mx-1 here give the space between columns */}
      <View className="-mx-1 flex-row flex-wrap gap-y-3">{fields}</View>

      {picker ? (
        <DateTimePicker
          key={picker}
          mode="date"
          presentation="dialog"
          value={pickerDate}
          maximumDate={new Date()}
          onValueChange={(_event, date) => {
            setPicker(null);
            if (picker === 'from') changeFrom(date);
            else changeTo(date);
          }}
          onDismiss={() => setPicker(null)}
        />
      ) : null}
    </View>
  );
};

export default TimelineFiltersBar;
