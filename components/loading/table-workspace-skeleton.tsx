import type { ReactNode } from "react";
import { Manrope, Sora } from "next/font/google";
import Navbar from "@/components/view/navbar/navbar";
import { cn } from "@/lib/utils";
import { LoadingStatus, Skeleton } from "./skeleton";

const sora = Sora({ subsets: ["latin"], weight: ["600"] });
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Mirrors the header and cell styles of the Home and Summary tables.
const headerStyling =
  "border-r border-b border-gray-200 bg-white px-4 py-4 text-left text-[13px] font-bold whitespace-nowrap text-black uppercase";
const cellStyling = "border-r border-b border-gray-200 px-4 py-3";

export type SkeletonColumn = {
  label: string;
  // Sizes the placeholder, and so approximates the loaded column width.
  cell: string;
  head?: string;
};

export function WorkspaceTitle() {
  return (
    <h1 className={`pr-4 text-[32px] text-black ${sora.className}`}>
      Order Workspace
    </h1>
  );
}

export function TableWorkspaceSkeleton({
  message,
  header,
  columns,
  footer,
}: {
  message: string;
  header: ReactNode;
  columns: SkeletonColumn[];
  footer: ReactNode;
}) {
  return (
    <div
      className={`flex h-dvh min-h-0 flex-col overflow-hidden bg-muted [&>nav]:shrink-0 ${manrope.className}`}
    >
      <Navbar />
      <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col px-6 pt-4 pb-6 md:px-10 md:pb-10">
        <LoadingStatus message={message} />
        {header}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm">
          <div className="h-1.5 w-full shrink-0 bg-primary" />
          <div className="min-h-0 w-full flex-1 overflow-hidden">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  {columns.map(({ label, head }) => (
                    <th key={label} className={cn(headerStyling, head)}>
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody aria-hidden="true">
                {Array.from({ length: 12 }, (_, row) => (
                  <tr key={row}>
                    {columns.map(({ label, cell }) => (
                      <td key={label} className={cellStyling}>
                        <Skeleton className={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {footer}
      </div>
    </div>
  );
}
