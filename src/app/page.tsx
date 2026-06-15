import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data, error } = await supabase
    .from("quizzes")
    .select("*");

  return (
    <main>
      <h1>Quiz Optimizer</h1>

      <pre>{JSON.stringify(data, null, 2)}</pre>

      <pre>{JSON.stringify(error, null, 2)}</pre>
    </main>
  );
}