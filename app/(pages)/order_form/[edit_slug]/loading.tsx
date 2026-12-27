import Link from "next/link";
import {
  labelStyling,
  onPrimary,
  OrderSkeletonFrame,
  sectionTitleStyling,
} from "@/components/loading/order-skeleton";
import { Skeleton } from "@/components/loading/skeleton";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const boxStyling = "flex flex-col gap-3 rounded-lg border p-4";

// A saved order opens read-only, with its costs shown as tables.
function CostTable({
  title,
  headings,
  rows,
}: {
  title: string;
  headings: string[];
  rows: number;
}) {
  return (
    <div className="space-y-4">
      <h3 className={sectionTitleStyling}>{title}</h3>
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-center text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              {headings.map((heading) => (
                <th key={heading} className="px-4 py-3">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody aria-hidden="true" className="divide-y">
            {Array.from({ length: rows }, (_, row) => (
              <tr key={row}>
                {headings.map((heading) => (
                  <td key={heading} className="px-4 py-3">
                    <Skeleton className="mx-auto h-5 w-3/4" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <OrderSkeletonFrame
      message="Loading order details…"
      heading={
        <>
          <Skeleton className="h-8 w-80 max-w-full" />
          <Skeleton className="h-8 w-48" />
        </>
      }
      meta={[
        { label: "Created By" },
        { label: "Last Edited By" },
        { label: "Last Edited At" },
        { label: "Purchase Order Number" },
        { label: "Date Created" },
      ]}
      actions={
        <>
          <Skeleton className={cn("h-10 w-24", onPrimary)} />
          <Link
            href="/home"
            className={cn(
              buttonVariants(),
              "rounded-lg bg-white text-primary normal-case hover:bg-border",
            )}
          >
            Back
          </Link>
        </>
      }
      documents={
        <div className="rounded-lg border p-3">
          <Skeleton className="h-10" />
        </div>
      }
    >
      <div className="grid grid-cols-1 items-start gap-6 @sm:grid-cols-2 @lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(8rem,0.5fr)]">
        {["Order Handled By", "Reference Number", "Import By"].map((label) => (
          <div key={label}>
            <strong className="block">{label}</strong>
            <Skeleton className="my-0.5 h-5 w-32 max-w-full" />
          </div>
        ))}
      </div>
      <div
        className={cn(boxStyling, "grid grid-cols-1 gap-x-8 @xl:grid-cols-2")}
      >
        <h2 className={cn("col-span-full", sectionTitleStyling)}>
          Project Information
        </h2>
        {["System Type", "Project Name", "Customer", "End User"].map(
          (label) => (
            <div key={label} className="flex h-6 items-center gap-2">
              <strong>{label}:</strong>
              <Skeleton className="h-5 w-32" />
            </div>
          ),
        )}
      </div>
      <div className={boxStyling}>
        <h2 className={sectionTitleStyling}>Payment Information</h2>
        <div className="flex h-6 items-center gap-2">
          <strong>Client Order Value:</strong>
          <Skeleton className="h-5 w-24" />
        </div>
        <div className="space-y-3">
          <p className={cn(labelStyling, "mb-3")}>Payment Mode</p>
          <div className="grid grid-cols-[5rem_5rem_5rem] gap-3">
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
          </div>
        </div>
      </div>
      <CostTable
        title="Material Cost"
        headings={["Supplier", "Amount", "Currency", "Documents"]}
        rows={3}
      />
      <CostTable
        title="Miscellaneous Costs"
        headings={["Expenditure", "Amount", "Currency"]}
        rows={2}
      />
    </OrderSkeletonFrame>
  );
}
