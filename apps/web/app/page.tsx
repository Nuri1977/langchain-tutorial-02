import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CURRENT_EPISODE,
  episodes,
  formatEpisodeNumber,
  stages,
} from "@/lib/episodes";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-12 sm:px-6">
      <header className="flex flex-col items-start gap-3">
        <Badge variant="secondary">
          Episode {formatEpisodeNumber(CURRENT_EPISODE)}
        </Badge>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          LangChain Deep Agents in TypeScript
        </h1>
        <p className="text-muted-foreground">
          One Next.js app, built one episode at a time. Each episode follows a
          section of the{" "}
          <a
            className="font-medium text-foreground underline underline-offset-4"
            href="https://docs.langchain.com/oss/javascript/deepagents/overview"
            target="_blank"
            rel="noopener noreferrer"
          >
            Deep Agents docs
          </a>{" "}
          and ends with a git tag you can check out.
        </p>
      </header>

      {stages.map((stage) => (
        <Card key={stage.id}>
          <CardHeader>
            <CardTitle>{stage.name}</CardTitle>
            <CardDescription>{stage.summary}</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="flex flex-col divide-y">
              {episodes
                .filter((episode) => episode.stage === stage.id)
                .map((episode) => (
                  <li
                    key={episode.tag}
                    className="flex items-baseline gap-3 py-2 first:pt-0 last:pb-0"
                  >
                    <span className="font-mono text-sm text-muted-foreground">
                      {formatEpisodeNumber(episode.number)}
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span
                        className={
                          episode.number > CURRENT_EPISODE
                            ? "text-muted-foreground"
                            : undefined
                        }
                      >
                        {episode.title}
                      </span>
                      <code className="truncate font-mono text-xs text-muted-foreground">
                        {episode.tag}
                      </code>
                    </div>
                    {episode.number === CURRENT_EPISODE && (
                      <Badge>Current</Badge>
                    )}
                    {episode.number < CURRENT_EPISODE && (
                      <Badge variant="outline">Done</Badge>
                    )}
                  </li>
                ))}
            </ol>
          </CardContent>
        </Card>
      ))}
    </main>
  );
}
