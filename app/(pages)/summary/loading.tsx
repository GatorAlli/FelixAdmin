import { Skeleton } from "@/components/loading/skeleton";
import {
  TableWorkspaceSkeleton,
  WorkspaceTitle,
} from "@/components/loading/table-workspace-skeleton";

const text = "my-0.5 h-4";

// Supplier and expense columns depend on the orders, so only fixed ones appear.
const columns = [
  { label: "SL", cell: `${text} w-4` },
  { label: "CREATED BY", cell: `${text} w-24` },
  { label: "ORDER REF.", cell: `${text} w-36` },
  { label: "PAYMENT MODE", cell: `${text} w-10` },
  { label: "CLIENT ORDER VALUE (USD)", cell: `${text} w-20` },
  { label: "PROJECT NAME", cell: `${text} w-40` },
  { label: "CLIENT NAME", cell: `${text} w-32` },
  { label: "END USER", cell: `${text} w-28` },
  { label: "SYSTEM TYPE", cell: `${text} w-20` },
  { label: "ORDER HANDLED BY", cell: `${text} w-32` },
];

export default function Loading() {
  return (
    <TableWorkspaceSkeleton
      message="Loading order summary…"
      columns={columns}
      header={
        <div className="mb-6 flex shrink-0 flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <WorkspaceTitle />
            <p className="mt-1 text-[15px] font-medium text-black">
              Comprehensive overview of all engineering orders and supplier
              costs.
            </p>
          </div>
          <Skeleton className="h-10 w-45 shrink-0" />
        </div>
      }
      footer={
        <div className="shrink-0 pt-4">
          <Skeleton className="h-10 w-96 max-w-full" />
        </div>
      }
    />
  );
}
