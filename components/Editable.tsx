import { missing } from "@/data/site";
import { isEmpty } from "@/lib/format";

export function Editable({
  value,
  label = missing,
}: {
  value?: string;
  label?: string;
}) {
  if (isEmpty(value)) {
    return (
      <span className="inline-flex items-center rounded-sm border border-dashed border-bronze/50 bg-bronze/10 px-2 py-0.5 text-sm text-bronze-deep dark:text-bronze-light">
        {label}
      </span>
    );
  }

  return <>{value}</>;
}
