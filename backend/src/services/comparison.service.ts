type Test = {
    testName: string;
    value: string;
    riskLevel: "Low" | "Moderate" | "High";
};

export const compareReports = (
    oldTests: Test[],
    newTests: Test[]
) => {
    const result: any[] = [];

    oldTests.forEach((oldTest) => {
        const newTest = newTests.find(
            (t) => t.testName === oldTest.testName
        );

        if (!newTest) return;

        let trend = "Stable";

        const riskScoreMap = {
            Low: 1,
            Moderate: 2,
            High: 3,
        };

        const oldScore = riskScoreMap[oldTest.riskLevel];
        const newScore = riskScoreMap[newTest.riskLevel];

        if (newScore > oldScore) trend = "Worsened";
        if (newScore < oldScore) trend = "Improved";

        result.push({
            testName: oldTest.testName,
            oldRisk: oldTest.riskLevel,
            newRisk: newTest.riskLevel,
            trend,
        });
    });

    return result;
};