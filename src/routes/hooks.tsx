import { createFileRoute } from "@tanstack/react-router";
import { EpisodeRun } from "@/components/episode-run";
import { unwrittenHooks } from "@/lib/unwritten-hooks";

export const Route = createFileRoute("/hooks")({
  component: function UnwrittenHooks() {
    return <EpisodeRun episodes={unwrittenHooks} storageKey="unwritten-hooks" />;
  },
  head: () => ({
    meta: [
      { title: "Unwritten — Five Hooks" },
      {
        name: "description",
        content: "Five supernatural episodes. A girl, a boy, a garden, and a father who must not paint her young again.",
      },
    ],
  }),
});
