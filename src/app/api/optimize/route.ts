import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { questions, timeLimit } = await req.json();

  const n = questions.length;

  const dp = Array(n + 1)
    .fill(null)
    .map(() => Array(timeLimit + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const question = questions[i - 1];

    for (let t = 0; t <= timeLimit; t++) {
      if (question.time_required <= t) {
        dp[i][t] = Math.max(
          dp[i - 1][t],
          dp[i - 1][t - question.time_required] +
            question.score
        );
      } else {
        dp[i][t] = dp[i - 1][t];
      }
    }
  }

  let t = timeLimit;
  const selectedQuestions = [];

  for (let i = n; i > 0; i--) {
    if (dp[i][t] !== dp[i - 1][t]) {
      selectedQuestions.push(questions[i - 1]);
      t -= questions[i - 1].time_required;
    }
  }

  return NextResponse.json({
    maxScore: dp[n][timeLimit],
    selectedQuestions,
  });
}