import DateTimePicker from '@expo/ui/community/datetime-picker';
import { zodResolver } from '@hookform/resolvers/zod';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as zod from 'zod';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Text } from '@/components/ui/text';
import { Textarea } from '@/components/ui/textarea';

const urineColors = [
  'Normal',
  'Pale Yellow',
  'Yellow',
  'Dark Yellow',
  'Amber',
  'Orange',
  'Brown',
  'Red',
  'Pink',
  'Cloudy',
] as const;

const severities = ['None', 'Mild', 'Moderate', 'Severe'] as const;

const bloodOptions = [
  { label: 'Yes', value: true },
  { label: 'No', value: false },
  { label: 'Not sure', value: null },
];

const schema = zod.object({
  occurredAt: zod.iso
    .datetime('Choose a date and time')
    .refine(
      (value) => new Date(value) <= new Date(),
      'Time cannot be in the future',
    ),
  color: zod.enum(urineColors, 'Choose a color'),
  difficulty: zod.enum(severities, 'Choose a difficulty'),
  painLevel: zod.enum(severities, 'Choose a pain level'),
  bloodVisible: zod.boolean().nullable(),
  notes: zod.string().max(1000, 'Use 1000 characters or fewer').nullable(),
});

export type UrineLogFormValues = zod.infer<typeof schema>;

type UrineLogFormProps = {
  defaultValues?: Partial<UrineLogFormValues>;
  readOnly?: boolean;
  submitLabel?: string;
  isSaving?: boolean;
  hasSaveError?: boolean;
  onSubmit: (data: UrineLogFormValues) => void;
};

const UrineLogForm = ({
  defaultValues,
  submitLabel = 'Save',
  readOnly = false,
  isSaving = false,
  hasSaveError = false,
  onSubmit,
}: UrineLogFormProps) => {
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const [picker, setPicker] = useState<'date' | 'time' | null>(null);

  const urineLogForm = useForm<UrineLogFormValues>({
    defaultValues: {
      occurredAt: new Date().toISOString(),
      bloodVisible: null,
      notes: null,
      ...defaultValues,
    },
    resolver: zodResolver(schema),
    mode: 'onChange',
  });

  return (
    <KeyboardAvoidingView
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
      style={{ flex: 1 }}
    >
      <ScrollView
        className="flex-1 bg-background"
        contentContainerStyle={{
          gap: 32,
          padding: 24,
          paddingBottom: 24 + insets.bottom,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Controller
          control={urineLogForm.control}
          name="occurredAt"
          render={({ field, fieldState }) => (
            <View className="gap-2">
              <Text>Date and time</Text>

              <Button
                variant="outline"
                disabled={readOnly}
                className={readOnly ? 'opacity-100' : undefined}
                onPress={() => setPicker('date')}
              >
                <Text>{new Date(field.value).toLocaleString()}</Text>
              </Button>

              {picker ? (
                <DateTimePicker
                  key={picker}
                  mode={picker}
                  presentation="dialog"
                  value={new Date(field.value)}
                  maximumDate={picker === 'date' ? new Date() : undefined}
                  onValueChange={(_event, date) => {
                    field.onChange(date.toISOString());
                    setPicker(picker === 'date' ? 'time' : null);
                  }}
                  onDismiss={() => setPicker(null)}
                />
              ) : null}

              {fieldState.error ? (
                <Text className="text-destructive">
                  {fieldState.error.message}
                </Text>
              ) : null}
            </View>
          )}
        />

        <Controller
          control={urineLogForm.control}
          name="color"
          render={({ field, fieldState }) => (
            <View className="gap-2">
              <Text>Color</Text>

              <Select
                value={
                  field.value
                    ? { value: field.value, label: field.value }
                    : undefined
                }
                onValueChange={(option) => field.onChange(option?.value)}
                disabled={readOnly}
              >
                <SelectTrigger
                  disabled={readOnly}
                  className={readOnly ? 'opacity-100' : undefined}
                >
                  <SelectValue placeholder="Choose a color" />
                </SelectTrigger>
                <SelectContent>
                  {urineColors.map((color) => (
                    <SelectItem key={color} value={color} label={color} />
                  ))}
                </SelectContent>
              </Select>

              {fieldState.error ? (
                <Text className="text-destructive">
                  {fieldState.error.message}
                </Text>
              ) : null}
            </View>
          )}
        />

        <Controller
          control={urineLogForm.control}
          name="difficulty"
          render={({ field, fieldState }) => (
            <View className="gap-2">
              <Text>Difficulty</Text>

              <RadioGroup
                value={field.value ?? ''}
                onValueChange={field.onChange}
                disabled={readOnly}
              >
                {severities.map((severity) => (
                  <View key={severity} className="flex-row items-center gap-3">
                    <RadioGroupItem value={severity} aria-label={severity} />
                    <Label
                      onPress={
                        readOnly ? undefined : () => field.onChange(severity)
                      }
                    >
                      {severity}
                    </Label>
                  </View>
                ))}
              </RadioGroup>

              {fieldState.error ? (
                <Text className="text-destructive">
                  {fieldState.error.message}
                </Text>
              ) : null}
            </View>
          )}
        />

        <Controller
          control={urineLogForm.control}
          name="painLevel"
          render={({ field, fieldState }) => (
            <View className="gap-2">
              <Text>Pain level</Text>

              <RadioGroup
                value={field.value ?? ''}
                onValueChange={field.onChange}
                disabled={readOnly}
              >
                {severities.map((severity) => (
                  <View key={severity} className="flex-row items-center gap-3">
                    <RadioGroupItem value={severity} aria-label={severity} />
                    <Label
                      onPress={
                        readOnly ? undefined : () => field.onChange(severity)
                      }
                    >
                      {severity}
                    </Label>
                  </View>
                ))}
              </RadioGroup>

              {fieldState.error ? (
                <Text className="text-destructive">
                  {fieldState.error.message}
                </Text>
              ) : null}
            </View>
          )}
        />

        <Controller
          control={urineLogForm.control}
          name="bloodVisible"
          render={({ field }) => (
            <View className="gap-2">
              <Text>Blood seen</Text>

              <RadioGroup
                value={String(field.value)}
                onValueChange={(value) =>
                  field.onChange(value === 'null' ? null : value === 'true')
                }
                disabled={readOnly}
              >
                {bloodOptions.map((option) => (
                  <View
                    key={option.label}
                    className="flex-row items-center gap-3"
                  >
                    <RadioGroupItem
                      value={String(option.value)}
                      aria-label={option.label}
                    />
                    <Label
                      onPress={
                        readOnly
                          ? undefined
                          : () => field.onChange(option.value)
                      }
                    >
                      {option.label}
                    </Label>
                  </View>
                ))}
              </RadioGroup>
            </View>
          )}
        />

        <Controller
          control={urineLogForm.control}
          name="notes"
          render={({ field, fieldState }) => (
            <View className="gap-2">
              <Text>Notes</Text>

              <Textarea
                aria-label="Notes"
                className={readOnly ? 'opacity-100' : undefined}
                placeholder="Add notes (optional)"
                value={field.value ?? ''}
                onChangeText={(text) => field.onChange(text || null)}
                onBlur={field.onBlur}
                editable={!readOnly}
              />

              {fieldState.error ? (
                <Text className="text-destructive">
                  {fieldState.error.message}
                </Text>
              ) : null}
            </View>
          )}
        />

        {readOnly ? null : (
          <>
            {hasSaveError ? (
              <Text className="text-destructive">
                Could not save your log. Please try again.
              </Text>
            ) : null}

            <Button
              disabled={isSaving}
              onPress={() => urineLogForm.handleSubmit(onSubmit)()}
            >
              <Text>{isSaving ? 'Saving...' : submitLabel}</Text>
            </Button>
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default UrineLogForm;
