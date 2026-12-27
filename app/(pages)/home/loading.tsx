import { Skeleton } from "@/components/loading/skeleton";
import {
  TableWorkspaceSkeleton,
  WorkspaceTitle,
} from "@/components/loading/table-workspace-skeleton";

const text = "my-0.5 h-4";

// The admin-only Revoke Access column is left out until the role is known.
const columns = [
  { label: "SL", cell: `${text} w-4` },
  { label: "OPEN ORDER", cell: "h-9 w-24", head: "w-px" },
  { label: "CREATED BY", cell: `${text} w-24` },
  { label: "ORDER NO.", cell: `${text} w-36` },
  { label: "CLIENT ORDER VALUE", cell: `${text} w-20` },
  { label: "PROJECT NAME", cell: `${text} w-40` },
  { label: "CLIENT NAME", cell: `${text} w-32` },
  { label: "END USER", cell: `${text} w-28` },
];

export default function Loading() {
  return (
    <TableWorkspaceSkeleton
      message="Loading orders…"
      columns={columns}
      header={
        <div className="mb-4 flex shrink-0 flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <WorkspaceTitle />
            <p className="mt-1 flex items-center gap-1.5 text-[15px] font-medium text-black">
              Hello <Skeleton className="h-4 w-24" />
            </p>
          </div>
          <Skeleton className="h-10 w-52" />
        </div>
      }
      footer={
        <div className="shrink-0 pt-4">
          <Skeleton className="h-10 w-45" />
        </div>
      }
    />
  );
}
