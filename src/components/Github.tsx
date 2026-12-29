"use client";

import { githubConfig } from "@/components/shared/Github";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

import Container from "./shared/Container";
const ActivityCalendar = dynamic(
  () => import("react-activity-calendar").then((mod) => mod.ActivityCalendar),
  { ssr: false },
);

export type ContributionItem = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

import snapshot from './calendar-snapshot';

export default function Github() {
  const [contributions, setContributions] = useState(snapshot);
  const totalContributions = contributions.reduce((sum, day) => sum + day.count, 0);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/calendar', { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(days => {
        if (Array.isArray(days) && days.length >= 365 &&
            days[days.length - 1]?.date >= snapshot[snapshot.length - 1].date &&
            days.some(day => day.count > 0)) {
          setContributions(days.slice(-365));
        }
      }).catch(() => { /* Keep the dated GitHub snapshot when offline. */ });
    return () => controller.abort();
  }, []);

  return (
    <Container className="mt-0">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-foreground text-2xl font-bold">
              {githubConfig.title}
            </h2>
            <p className="text-muted-foreground text-sm">
              <b>@0xSHSH</b> · Shanmukh Sharma&apos;s {githubConfig.subtitle}
            </p>
            {totalContributions > 0 && (
              <p className="text-primary mt-1 text-sm font-medium">
                365 days through {contributions[contributions.length - 1].date} ·{" "}
                <span className="font-black">
                  {totalContributions.toLocaleString()}
                </span>{" "}
                contributions
              </p>
            )}
          </div>
        </div>

        {/* Content */}
        <div data-calendar={contributions === snapshot ? "snapshot" : "updated"} className="relative overflow-hidden space-y-4">
            <div className="bg-background/50 relative rounded-lg border border-dashed border-black/20 p-6 backdrop-blur-sm dark:border-white/10">
              <div className="w-full overflow-x-auto" dir="rtl">
                <div dir="ltr" className="w-fit min-w-max">
                <ActivityCalendar
                  data={contributions}
                  blockSize={12}
                  blockMargin={4}
                  fontSize={githubConfig.fontSize}
                  colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
                  maxLevel={githubConfig.maxLevel}
                  showTotalCount={false}
                  showColorLegend={true}
                  showMonthLabels={true}
                  theme={githubConfig.theme}
                  labels={{
                    months: githubConfig.months,
                    weekdays: githubConfig.weekdays,
                    totalCount: githubConfig.totalCountLabel,
                  }}
                  style={{
                    color: "rgb(139, 148, 158)",
                  }}
                />
                </div>
              </div>
            </div>
            <div className="flex justify-start">
              <Button variant="outline" asChild>
                <Link
                  href={`https://github.com/${githubConfig.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                  aria-label="View GitHub Profile"
                >
                  <GitHubLogoIcon className="h-4 w-4" />
                  View GitHub Profile
                </Link>
              </Button>
            </div>
          </div>
      </div>
    </Container>
  );
}
