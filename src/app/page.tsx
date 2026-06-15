import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default async function Home() {
  const { data: quizzes } = await supabase
    .from("quizzes")
    .select("*");

  return (
    <main style={{ padding: "30px" }}>
      <h1>Quiz Optimizer</h1>

      {quizzes?.map((quiz) => (
        <div
          key={quiz.id}
          style={{
            border: "1px solid #444",
            borderRadius: "10px",
            padding: "20px",
            marginTop: "15px",
          }}
        >
          <h2>{quiz.title}</h2>
          <p>{quiz.description}</p>

          <Link href={`/quiz/${quiz.id}`}>
            <button>Start Quiz</button>
          </Link>
        </div>
      ))}
    </main>
  );
}