import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

interface Props {
    score: number;
}

const RiskChart = ({ score }: Props) => {
    const data = [
        {
            name: "Risk",
            value: score,
            fill:
                score > 60
                    ? "#ef4444"
                    : score > 30
                        ? "#f59e0b"
                        : "#22c55e",
        },
    ];

    return (
        <div className="flex justify-center">
            <RadialBarChart
                width={250}
                height={250}
                innerRadius="80%"
                outerRadius="100%"
                data={data}
                startAngle={90}
                endAngle={-270}
            >
                <PolarAngleAxis
                    type="number"
                    domain={[0, 100]}
                    angleAxisId={0}
                    tick={false}
                />
                <RadialBar
                    background
                    dataKey="value"
                    cornerRadius={10}
                />
            </RadialBarChart>
            <div className="absolute text-center mt-24">
                <p className="text-3xl font-bold">{score}</p>
                <p className="text-gray-500 text-sm">Risk Score</p>
            </div>
        </div>
    );
};

export default RiskChart;