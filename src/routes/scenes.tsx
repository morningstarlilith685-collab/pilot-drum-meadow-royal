import { createFileRoute } from "@tanstack/react-router";
import { SixScenes } from "@/components/six-scenes";

export const Route = createFileRoute("/scenes")({
  component: SixScenes,
  head: () => ({
    meta: [
      { title: "Unwritten — Six Scenes" },
      {
        name: "description",
        content: "Six interactive horror scenes. The girl, the boy, and two children who are not yet canon.",
      },
    ],
  }),
});
