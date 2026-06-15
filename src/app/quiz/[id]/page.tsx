import { supabase } from "@/lib/supabase";

export default async function QuizPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  
  const { data: questions, error } = await supabase
    .from("questions")
    .select("*")
    .eq("quiz_id", Number(id));

  console.log("QUESTIONS:", questions);
  console.log("ERROR:", error);

  return (
    <main>
      <h1>Quiz Questions</h1>

      {error && <p>Error: {error.message}</p>}

      {questions?.map((question) => (
        <div key={question.id}>
          <h3>{question.question_text}</h3>
        </div>
      ))}
    </main>
  );
}