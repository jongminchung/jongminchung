import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@jongminchung/ui/components/card";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  SquareTerminalIcon,
} from "lucide-react";
import { getHomeContent } from "#lib/home/content";
import type { Locale } from "#lib/site-routing";

export function WorkSection({ locale }: { readonly locale: Locale }) {
  const { destinations, destinationsLabel } = getHomeContent(locale);
  return (
    <section
      className="home-container home-spaces"
      id="work"
      aria-labelledby="spaces-title"
    >
      <h2 className="sr-only" id="spaces-title">
        {destinationsLabel}
      </h2>
      {destinations.map((destination) => {
        const Icon =
          destination.id === "tech" ? SquareTerminalIcon : BookOpenIcon;
        return (
          // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- Card content supplies the visible link name.
          <a
            className="flex min-w-0 rounded-2xl"
            data-project="true"
            data-home-site={destination.id}
            href={destination.href}
            key={destination.id}
          >
            <Card className="home-space w-full gap-0 ring-0">
              <CardHeader className="gap-0 p-0">
                <div className="flex items-center justify-between text-muted-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                  <span className="font-mono text-xs">
                    {destination.id}.jamie.kr
                  </span>
                </div>
                <CardTitle>
                  <h3>{destination.title}</h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <CardDescription>
                  <p>{destination.description}</p>
                </CardDescription>
              </CardContent>
              <CardFooter className="home-space-bottom border-0 bg-transparent p-0">
                <ul aria-label={destination.title}>
                  {destination.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
                <span className="home-space-action">
                  {destination.action}
                  <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                </span>
              </CardFooter>
            </Card>
          </a>
        );
      })}
    </section>
  );
}
