import { useEffect, useState } from "react";
import { ResponsiveContainer, Bar, XAxis, Legend, BarChart, LabelList } from "recharts";
import theme from "../../../../style/theme";

const ResolvedQuestionGraph = ({ data }) => {
  const [chartData, setChartData] = useState([
    {
      name: "3주전",
      correct: 0,
      wrong: 0,
      ungraded: 0,
    },
    {
      name: "2주전",
      correct: 0,
      wrong: 0,
      ungraded: 0,
    },
    {
      name: "1주전",
      correct: 0,
      wrong: 0,
      ungraded: 0,
    },
    {
      name: "이번주",
      correct: 0,
      wrong: 0,
      ungraded: 0,
    },
  ]);

  useEffect(() => {
    setChartData(
      ["3주전", "2주전", "1주전", "이번주"].map((name, idx) => {
        const i = 3 - idx; // 역순으로 매칭
        return {
          name,
          correct: data.correctNumPerWeek[i],
          wrong: data.quesNumPerWeek[i] - data.correctNumPerWeek[i] - data.ungradedNumPerWeek[i],
          ungraded: data.ungradedNumPerWeek[i],
        };
      })
    );
  }, [data]);
  return (
    <ResponsiveContainer width="100%" height={300} padding="10px">
      <BarChart
        data={chartData}
        tickMargin={10}
        axisLine={false}
        style={{ fontSize: "15px", fontWeight: "500", lineHeight: "24.2px" }}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <XAxis dataKey="name" tickLine={false} axisLine={false} />
        <Legend
          verticalAlign="bottom"
          align="center"
          iconType="circle"
          iconSize={14}
          wrapperStyle={{
            fontSize: "10rem",
            fontWeight: 500,
            marginBottom: "10px",
          }}
          formatter={(value) => (
            <span
              style={{
                color: theme.colors.gray70,
                height: "100%",
                position: "relative",
                top: "-4px",
              }}
            >
              {value}
            </span>
          )}
        />

        <Bar dataKey="correct" stackId="a" barSize={37} fill={theme.colors.main60} name="정답">
          <LabelList dataKey="correct" position="center" fill="#fff" />
        </Bar>

        <Bar dataKey="wrong" stackId="a" barSize={37} fill={theme.colors.brightWarning} name="오답">
          <LabelList dataKey="wrong" position="center" fill="#fff" />
        </Bar>

        <Bar
          dataKey="ungraded"
          stackId="a"
          barSize={37}
          fill={theme.colors.gray30}
          name="미채점"
          label={{ position: "top" }}
        ></Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ResolvedQuestionGraph;
