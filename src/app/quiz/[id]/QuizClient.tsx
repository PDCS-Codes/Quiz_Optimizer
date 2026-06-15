"use client";

import { useState } from "react";

export default function QuizClient({ questions }: any) {
    const [selectedAnswers, setSelectedAnswers] = useState<{
        [key: number]: number;
    }>({});

    const [score, setScore] = useState<number | null>(null);

    const [timeLimit, setTimeLimit] = useState(15);
    const [recommendation, setRecommendation] = useState<any>(null);

    const handleSubmit = () => {
        let correct = 0;

        questions.forEach((question: any) => {
            const selectedOptionId = selectedAnswers[question.id];

            const correctOption = question.options.find(
                (option: any) => option.is_correct
            );

            if (selectedOptionId === correctOption?.id) {
                correct++;
            }
        });

        setScore(correct);
    };

    const getOptimalQuestions = async () => {
        console.log("BUTTON CLICKED");

        const response = await fetch("/api/optimize", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                questions,
                timeLimit,
            }),
        });

        const data = await response.json();

        console.log("API RESPONSE:", data);

        setRecommendation(data);
    };



    return (
        <main style={{ padding: "20px" }}>
            <h1>Quiz Questions</h1>

            {questions.map((question: any) => (
                <div
                    key={question.id}
                    style={{
                        border: "1px solid gray",
                        padding: "15px",
                        marginBottom: "20px",
                    }}
                >
                    <h3>{question.question_text}</h3>

                    {question.options.map((option: any) => (
                        <label
                            key={option.id}
                            style={{ display: "block", marginBottom: "8px" }}
                        >
                            <input
                                type="radio"
                                name={`question-${question.id}`}
                                value={option.id}
                                onChange={() =>
                                    setSelectedAnswers({
                                        ...selectedAnswers,
                                        [question.id]: option.id,
                                    })
                                }
                            />

                            {" "}
                            {option.option_text}
                        </label>
                    ))}
                </div>
            ))}

            <div style={{ marginBottom: "20px" }}>
                <label>
                    Time Limit (minutes):
                </label>

                <input
                    type="number"
                    value={timeLimit}
                    onChange={(e) =>
                        setTimeLimit(Number(e.target.value))
                    }
                    style={{
                        marginLeft: "10px",
                        padding: "5px",
                    }}
                />

                <button
                    onClick={getOptimalQuestions}
                    style={{
                        marginLeft: "10px",
                        padding: "8px 15px",
                    }}
                >
                    Optimize Questions
                </button>
            </div>

            <button
                onClick={handleSubmit}
                style={{
                    backgroundColor: "blue",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                Submit Quiz
            </button>

            {score !== null && (
                <h2 style={{ marginTop: "20px" }}>
                    Score: {score}/{questions.length}
                </h2>
            )}

            {recommendation && (
                <div
                    style={{
                        marginTop: "30px",
                        border: "1px solid gray",
                        padding: "15px",
                        borderRadius: "10px",
                    }}
                >
                    <h2>Optimal Question Set</h2>

                    <p>
                        <strong>Maximum Score:</strong>{" "}
                        {recommendation.maxScore}
                    </p>

                    <ul>
                        {recommendation.selectedQuestions.map(
                            (question: any) => (
                                <li key={question.id}>
                                    {question.question_text}
                                    {" "}
                                    (Score: {question.score},
                                    Time: {question.time_required})
                                </li>
                            )
                        )}
                    </ul>
                </div>
            )}
            
        </main>
    );
}