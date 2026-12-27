import { Manrope } from "next/font/google";
import Navbar from "@/components/view/navbar/navbar";
import { LoadingStatus, Skeleton } from "@/components/loading/skeleton";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const labelStyling = "text-base font-bold tracking-wide uppercase";

// Mirrors one suggestion editor in SettingsLists.
function ListSkeleton({
  title,
  itemLabel,
  rows,
  withAddress = false,
}: {
  title: string;
  itemLabel: string;
  rows: number;
  withAddress?: boolean;
}) {
  return (
    <section className="w-full min-w-0 rounded-lg border bg-card p-5 sm:p-6">
      <h2 className="text-[1.21em] font-extrabold">{title}</h2>
      <div className="mt-4 flex flex-col gap-4">
        <div className="flex flex-col gap-4 rounded-lg border px-4 py-2">
          {Array.from({ length: rows }, (_, row) => (
            <div
              key={row}
              className="grid min-w-0 grid-cols-[1.5rem_minmax(0,1fr)_3.5rem] items-start gap-4 py-2"
            >
              <Skeleton className="mt-10 h-6" />
              <div className="-ml-2 flex min-w-0 flex-col gap-2">
                <p className={labelStyling}>{itemLabel}</p>
                <Skeleton className="h-10" />
                {withAddress && (
                  <>
                    <p className={labelStyling}>Address</p>
                    <Skeleton className="h-10" />
                  </>
                )}
              </div>
              <Skeleton className="mt-8 h-10" />
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Skeleton className="h-10 w-14" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>
    </section>
  );
}

// The admin-only Users table sits below these lists and is left out.
export default function Loading() {
  return (
    <div className={`min-h-screen ${manrope.className}`}>
      <Navbar />
      <LoadingStatus message="Loading settings…" />
      <div className="p-4">
        <section className="grid grid-cols-1 items-start gap-4 rounded-lg border bg-card p-5 sm:p-6 md:grid-cols-2">
          <h1 className="col-span-full text-2xl font-extrabold underline underline-offset-4">
            Datalist Elements
          </h1>
          <div className="grid min-w-0 grid-cols-1 gap-4">
            <ListSkeleton
              title="Customers"
              itemLabel="Customer"
              rows={2}
              withAddress
            />
            <ListSkeleton title="Expenses" itemLabel="Expense" rows={2} />
          </div>
          <ListSkeleton title="Suppliers" itemLabel="Supplier" rows={5} />
        </section>
      </div>
    </div>
  );
}
