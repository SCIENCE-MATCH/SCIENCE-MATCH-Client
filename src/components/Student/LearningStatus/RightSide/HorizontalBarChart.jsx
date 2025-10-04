import { useEffect, useState } from "react";
import { Bar, XAxis, YAxis, ResponsiveContainer, BarChart, LabelList } from "recharts";

const HorizontalBarChart = ({ data }) => {
  const [chartData, setChartData] = useState();
  useEffect(() => {
    setChartData(
      ["상", "중상", "중", "중하", "하"].map((name, idx) => {
        return {
          name,
          percentage: data.accuracyPerLevel[idx] + 1,
          label: `${data.accuracyPerLevel[idx]}%`,
        };
      })
    );
  }, [data]);
  return (
    <ResponsiveContainer width="100%" height={258}>
      <BarChart
        layout="vertical"
        data={chartData}
        margin={{
          left: 55,
          right: 100,
        }}
      >
        <XAxis type="number" tickCount={0} />
        <YAxis
          dataKey="name"
          type="category"
          tickLine={false}
          axisLine={false}
          tickMargin={55}
          style={{ fontSize: "24px", fontWeight: "800", lineHeight: "29.05px" }}
        />
        <Bar dataKey="percentage" barSize={25} fill="#bbbbbbff" isAnimationActive={false}>
          <LabelList
            dataKey="label"
            position="left"
            style={{ fontSize: "20px", fontWeight: "400", lineHeight: "24.2px" }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};
export default HorizontalBarChart;
