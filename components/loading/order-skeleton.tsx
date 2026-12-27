import type { ReactNode } from "react";
import { Manrope } from "next/font/google";
import Navbar from "@/components/view/navbar/navbar";
import { panelFields } from "@/lib/drizzle/order-calculations";
import { cn } from "@/lib/utils";
import { LoadingStatus, Skeleton } from "./skeleton";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const labelStyling =
  "flex items-center gap-1 text-base font-bold tracking-wide";
export const sectionTitleStyling =
  "text-[1.21em] font-extrabold underline underline-offset-4";

// Placeholders on the green side panels need a light tint instead of grey.
export const onPrimary =
  "[--skeleton-base:rgb(255_255_255/0.2)] [--skeleton-glint:rgb(255_255_255/0.3)]";

const panelStyling =
  "flex flex-col gap-4 rounded-lg bg-primary p-5 text-white sm:p-6";

// A real label above a placeholder control.
export function Field({
  label,
  required = false,
  className,
  controlClassName,
}: {
  label: string;
  required?: boolean;
  className?: string;
  controlClassName?: string;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <p className={labelStyling}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
        )}
      </p>
      <Skeleton className={cn("h-10 w-full", controlClassName)} />
    </div>
  );
}

const settingsFields = [
  ["GBP To USD", "Euro To USD", "USD To SGD"],
  ["Order Handling Fee (%)", "Miscellaneous Handling Fee (%)"],
];

// The frame shared by the new-order and saved-order loading screens.
export function OrderSkeletonFrame({
  message,
  heading,
  meta,
  actions,
  documents,
  children,
}: {
  message: string;
  heading?: ReactNode;
  meta: { label: string; value?: string }[];
  actions: ReactNode;
  documents: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={manrope.className}>
      <Navbar />
      <LoadingStatus message={message} />
      <div className="flex flex-col gap-4 px-4 pt-4 lg:flex-row lg:items-center lg:justify-between">
        {heading}
      </div>
      <div className="grid grid-cols-1 items-start gap-4 p-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="@container w-full min-w-0 rounded-lg border bg-card p-5 sm:p-6">
            <div className="flex flex-col gap-8">{children}</div>
          </div>
          <div className="space-y-4 rounded-lg border bg-card p-5 sm:p-6">
            <h2 className={sectionTitleStyling}>Documents</h2>
            {documents}
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <div className={panelStyling}>
            {meta.map(({ label, value }) => (
              <div
                key={label}
                className="flex min-h-10 items-center justify-between gap-4"
              >
                <p className={labelStyling}>{label}:</p>
                {value ? (
                  <p className="text-xs font-bold">{value}</p>
                ) : (
                  <Skeleton className={cn("h-4 w-28", onPrimary)} />
                )}
              </div>
            ))}
          </div>
          <div className={panelStyling}>
            {panelFields.map(([key, label]) => (
              <div
                key={key}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4"
              >
                <p className={cn(labelStyling, "capitalize")}>
                  {label.toLowerCase()}:
                </p>
                <div className="flex items-center gap-4">
                  <Skeleton className={cn("h-4 w-16", onPrimary)} />
                  <Skeleton className={cn("h-10 w-18", onPrimary)} />
                </div>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              {actions}
            </div>
          </div>
          <div className={cn("@container", panelStyling)}>
            <h2 className="text-lg font-bold">Settings</h2>
            <div className="flex flex-col gap-6">
              {settingsFields.map((fields) => (
                <div
                  key={fields[0]}
                  className="grid grid-cols-1 items-end gap-6 @xl:grid-cols-2"
                >
                  {fields.map((label) => (
                    <Field
                      key={label}
                      label={label}
                      controlClassName={onPrimary}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
