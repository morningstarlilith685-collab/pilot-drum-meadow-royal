import { createFileRoute } from "@tanstack/react-router";
import { PaintingTrap } from "@/components/painting-trap";

export const Route = createFileRoute("/trap")({
  component: PaintingTrap,
  head: () => ({
    meta: [
      { title: "Unwritten — The Painting Trap" },
      {
        name: "description",
        content:
          "You are the girl in the painting. A witch, a father on the stairs, and five endings.",
      },
    ],
  }),
});
