import { useState } from 'react';
import { View } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';

import { Text } from '@/components/ui/text';
import { THEME } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import {
  chartDays,
  logsPerDay,
  STOOL_COLOR,
  URINE_COLOR,
  yAxisScale,
} from '@/lib/timeline-chart';
import { TimelineLog } from '@/Types/Types';

// Room for the y axis numbers to the left of the bars
const Y_AXIS_LABEL_WIDTH = 30;
const INITIAL_SPACING = 10;
// Room one date label needs, such as "16 Dec". Each day is at least this
// wide, so every day gets its label; when they don't all fit, the chart
// scrolls sideways
const LABEL_WIDTH = 40;

type TimelineChartProps = {
  logs: TimelineLog[];
  from: Date | null;
  to: Date | null;
};

const TimelineChart = ({ logs, from, to }: TimelineChartProps) => {
  const theme = THEME[useColorScheme() === 'dark' ? 'dark' : 'light'];
  const [width, setWidth] = useState(0);

  // Splits the space evenly between the days (60% bar, 40% gap),
  // but never narrower than a label
  const chartWidth = width - Y_AXIS_LABEL_WIDTH - 20;
  const days = chartDays(from, to);
  const dayWidth = Math.max(
    LABEL_WIDTH,
    (chartWidth - INITIAL_SPACING) / days.length,
  );

  // For stacked bars the library ignores labelWidth and squeezes each label
  // into the bar's own width, cutting "24 Nov" down to "2". So the chart gets
  // our own label, as wide as a date needs and centred under its bar
  const stackData = logsPerDay(logs, days).map((day) => ({
    ...day,
    labelComponent: () => (
      <Text
        numberOfLines={1}
        style={{
          width: LABEL_WIDTH,
          marginLeft: (dayWidth - LABEL_WIDTH) / 2,
          textAlign: 'center',
          fontSize: 10,
          color: theme.foreground,
        }}
      >
        {day.label}
      </Text>
    ),
  }));
  const highestDayTotal = Math.max(
    0,
    ...stackData.map((day) => day.stacks[0].value + day.stacks[1].value),
  );

  return (
    <View className="gap-3">
      <View className="flex-row gap-4">
        <View className="flex-row items-center gap-2">
          <View
            className="size-3 rounded-full"
            style={{ backgroundColor: URINE_COLOR }}
          />
          <Text className="text-sm">Urine</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <View
            className="size-3 rounded-full"
            style={{ backgroundColor: STOOL_COLOR }}
          />
          <Text className="text-sm">Stool</Text>
        </View>
      </View>

      {/* Measures the space first, so the chart fits it */}
      <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
        {width > 0 ? (
          <BarChart
            stackData={stackData}
            {...yAxisScale(highestDayTotal)}
            width={chartWidth}
            yAxisLabelWidth={Y_AXIS_LABEL_WIDTH}
            height={220}
            barWidth={dayWidth * 0.6}
            spacing={dayWidth * 0.4}
            initialSpacing={INITIAL_SPACING}
            // Opens on the latest day when the chart has to scroll
            scrollToEnd
            disablePress
            xAxisColor={theme.border}
            yAxisColor={theme.border}
            rulesColor={theme.border}
            yAxisTextStyle={{ color: theme.foreground, fontSize: 10 }}
          />
        ) : null}
      </View>
    </View>
  );
};

export default TimelineChart;
