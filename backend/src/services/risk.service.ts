type TestResult = {
    riskLevel: "Low" | "Moderate" | "High";
};

export const calculateRiskScore = (tests: TestResult[]) => {
    const riskMap = {
        Low: 10,
        Moderate: 25,
        High: 40,
    };

    let totalScore = 0;

    tests.forEach((test) => {
        totalScore += riskMap[test.riskLevel] || 0;
    });

    // Normalize (max assume 5 abnormal tests)
    const normalizedScore = Math.min(
        Math.round((totalScore / 200) * 100),
        100
    );

    let category = "Low";

    if (normalizedScore > 60) category = "High";
    else if (normalizedScore > 30) category = "Moderate";

    return {
        overallRiskScore: normalizedScore,
        riskCategory: category,
    };
};