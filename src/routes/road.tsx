import { createFileRoute } from "@tanstack/react-router";
import { FalseRoad } from "@/components/false-road";

export const Route = createFileRoute("/road")({
  component: FalseRoad,
  head: () => ({
    meta: [
      { title: "Unwritten — The False Road" },
      {
        name: "description",
        content:
          "A playable chapter of Unwritten. A boy, a road that lies, and a painting that remembers what you look at.",
      },
    ],
  }),
});
