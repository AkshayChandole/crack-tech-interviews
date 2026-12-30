"use client";

import { useState } from "react";
import { ExternalLink, ThumbsDown, ThumbsUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";

import { reportIssueUrl } from "./report-issue";

// "Was this helpful?" (recorded as an analytics event) and a link to report
// a problem with the page as a pre-filled GitHub issue.
export function PageFeedback({
  id,
  title,
  path,
}: {
  id: string;
  title: string;
  path: string;
}) {
  const [vote, setVote] = useState<"yes" | "no">();

  const send = (value: "yes" | "no") => {
    setVote(value);
    trackEvent("Feedback", { page: id, helpful: value });
  };

  return (
    <section
      aria-label="Feedback"
      className="mt-12 flex flex-col gap-3 rounded-lg border p-5 text-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <div aria-live="polite" className="flex items-center gap-3">
        {vote ? (
          <p className="text-muted-foreground">
            Thanks for the feedback.
            {vote === "no" &&
              " Reporting what was unclear helps us fix it fastest."}
          </p>
        ) : (
          <>
            <p className="font-medium">Was this helpful?</p>
            <Button variant="outline" size="sm" onClick={() => send("yes")}>
              <ThumbsUp aria-hidden="true" />
              Yes
            </Button>
            <Button variant="outline" size="sm" onClick={() => send("no")}>
              <ThumbsDown aria-hidden="true" />
              No
            </Button>
          </>
        )}
      </div>
      <a
        href={reportIssueUrl(siteConfig.repository, { title, path })}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1 text-link hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        Report an issue
        <ExternalLink aria-hidden="true" className="size-3.5" />
        <span className="sr-only">(opens GitHub in a new tab)</span>
      </a>
    </section>
  );
}
