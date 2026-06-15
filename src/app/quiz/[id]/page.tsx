import { supabase } from "@/lib/supabase";
import QuizClient from "./QuizClient";

export default async function QuizPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const { data: questions, error } = await supabase
        .from("questions")
        .select(`
  id,
  question_text,
  score,
  time_required,
  options (
    id,
    option_text,
    is_correct
  )
`)
        .eq("quiz_id", Number(id));

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    return <QuizClient questions={questions || []} />;
}