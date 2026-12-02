import { createFileRoute } from "@tanstack/react-router";
import { ChapterOne } from "@/components/chapter-one";

export const Route = createFileRoute("/chapter")({
  component: ChapterOne,
  head: () => ({
    meta: [
      { title: "Unwritten — Chapter One" },
      {
        name: "description",
        content: "One more page. Five scenes, a father’s puzzle, and three ways the chapter can end.",
      },
    ],
  }),
});
