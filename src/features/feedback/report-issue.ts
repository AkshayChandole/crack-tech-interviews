// Link to a new GitHub issue, pre-filled with the page it was reported from.
export function reportIssueUrl(
  repository: string,
  page: { title: string; path: string },
) {
  const params = new URLSearchParams({
    title: `Content issue: ${page.title}`,
    body: [
      `**Page:** ${page.title}`,
      `**URL:** ${page.path}`,
      "",
      "**What's wrong or unclear?**",
      "",
      "",
      "**What did you expect?**",
      "",
    ].join("\n"),
    labels: "content",
  });
  return `${repository}/issues/new?${params}`;
}
