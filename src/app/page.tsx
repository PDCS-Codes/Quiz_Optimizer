import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "20px" }}>
      <h1>Quiz Optimizer</h1>

      <Link href="/quiz/1">
        Start Quiz
      </Link>
    </main>
  );
}