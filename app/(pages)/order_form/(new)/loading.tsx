import {
  Field,
  labelStyling,
  onPrimary,
  OrderSkeletonFrame,
  sectionTitleStyling,
} from "@/components/loading/order-skeleton";
import { Skeleton } from "@/components/loading/skeleton";
import { cn } from "@/lib/utils";

const boxStyling = "rounded-lg border p-4";

// One empty supplier or expense row, as a new order starts with.
function CostRow({
  title,
  name,
  columns,
}: {
  title: string;
  name: string;
  columns: string;
}) {
  return (
    <div className="space-y-4">
      <h3 className={sectionTitleStyling}>{title}</h3>
      <div className="rounded-lg border px-4 py-2">
        <div
          className={cn(
            "grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-4 py-2",
            columns,
          )}
        >
          <Skeleton className="mt-8 h-10" />
          <Field label={name} />
          <Field label="Amount" className="col-start-2 @2xl:col-start-auto" />
          <Field label="Currency" className="col-start-2 @2xl:col-start-auto" />
        </div>
      </div>
      <Skeleton className="h-10 w-14" />
    </div>
  );
}

export default function Loading() {
  return (
    <OrderSkeletonFrame
      message="Loading new order form…"
      meta={[
        { label: "Created By" },
        { label: "Last Edited By", value: "Not edited yet" },
        { label: "Last Edited At", value: "Not edited yet" },
        { label: "Date Created" },
      ]}
      actions={
        <>
          <Skeleton className={cn("h-10 w-28", onPrimary)} />
          <Skeleton className={cn("h-10 w-44", onPrimary)} />
        </>
      }
      documents={
        <>
          <p className="text-sm text-muted-foreground">
            No documents attached.
          </p>
          <div className="rounded-lg border p-3">
            <Skeleton className="h-10" />
          </div>
          <Skeleton className="h-10 w-14" />
        </>
      }
    >
      <div className="grid grid-cols-1 items-start gap-6 @sm:grid-cols-2 @lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(8rem,0.5fr)]">
        <Field label="Order Handled By" controlClassName="w-44" />
        <Field label="Reference Number" />
        <Field label="Import By" />
      </div>
      <div
        className={cn(
          "grid grid-cols-1 gap-x-8 gap-y-3 @xl:grid-cols-2",
          boxStyling,
        )}
      >
        <h2 className={cn("col-span-full", sectionTitleStyling)}>
          Project Information
        </h2>
        <Field label="System Type" />
        <Field label="Project Name" required />
        <Field label="Customer Name" required />
        <Field label="End User" />
        <Field
          label="Project Notes"
          className="@xl:col-span-2"
          controlClassName="h-16"
        />
      </div>
      <div className={cn("flex flex-col gap-3", boxStyling)}>
        <h2 className={sectionTitleStyling}>Payment Information</h2>
        <div className="grid grid-cols-1 items-end gap-4 @xl:grid-cols-[minmax(0,1fr)_8rem]">
          <Field label="Client Order Value" />
          <Field label="Currency" />
        </div>
        <div className="space-y-3">
          <p className={cn(labelStyling, "mb-3")}>Payment Mode</p>
          <div className="grid grid-cols-[5rem_5rem_5rem] gap-3">
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
          </div>
        </div>
        <Field label="Payment Notes" controlClassName="h-16" />
      </div>
      <CostRow
        title="Material Cost"
        name="Supplier"
        columns="@2xl:grid-cols-[1.5rem_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.8fr)]"
      />
      <CostRow
        title="Miscellaneous Costs"
        name="Expenditure"
        columns="@2xl:grid-cols-[1.5rem_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.8fr)]"
      />
    </OrderSkeletonFrame>
  );
}
