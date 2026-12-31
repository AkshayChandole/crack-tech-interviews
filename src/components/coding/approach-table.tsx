import { type ApproachId, approachSectionTitles } from "@/lib/content/coding";

// "Approaches compared" summary at the end of a coding problem.
export function ApproachTable({
  approaches,
}: {
  approaches: {
    id: ApproachId;
    name: string;
    time: string;
    space: string;
  }[];
}) {
  return (
    <section aria-labelledby="approaches-heading" className="mt-12">
      <h2 id="approaches-heading" className="mb-4 text-lg font-semibold">
        Approaches compared
      </h2>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2 font-medium">
                Approach
              </th>
              <th scope="col" className="px-4 py-2 font-medium">
                Time
              </th>
              <th scope="col" className="px-4 py-2 font-medium">
                Space
              </th>
            </tr>
          </thead>
          <tbody>
            {approaches.map((approach) => (
              <tr key={approach.id} className="border-t">
                <th scope="row" className="px-4 py-2 font-normal">
                  <span className="font-medium">
                    {approachSectionTitles[approach.id]}
                  </span>
                  <span className="text-muted-foreground">
                    {" "}
                    · {approach.name}
                  </span>
                </th>
                <td className="px-4 py-2 font-mono">{approach.time}</td>
                <td className="px-4 py-2 font-mono">{approach.space}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
