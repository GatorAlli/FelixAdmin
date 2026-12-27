import Navbar from "@/components/view/navbar/navbar";
import { requireUser } from "@/lib/betterAuth/session";
import { db } from "@/lib/drizzle/drizzle-index";
import { data, users } from "@/lib/drizzle/schema";
import { asc } from "drizzle-orm";
import TableBody from "./TableBody";
import { Manrope, Sora } from "next/font/google";
import Link from "next/link";
import { Plus } from "lucide-react";
import { canEditOrder } from "@/lib/drizzle/order-access";

export const metadata = { title: "Home" };

const sora = Sora({
  subsets: ["latin"],
  weight: ["600"],
});
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Loads the signed-in profile and orders; the client table handles filtering.
export default async function Home() {
  const user = await requireUser();
  let name = "";
  let adminStatus = "";

  const userArray = await db.select().from(users);

  userArray.forEach((e) => {
    if (e.email === user.email) {
      adminStatus = String(e.status);
      name = String(e.name);
      return;
    }
  });

  const orders = await db.select().from(data).orderBy(asc(data.sl));

  return (
    <div
      className={`flex h-dvh min-h-0 flex-col overflow-hidden bg-muted [&>nav]:shrink-0 ${manrope.className}`}
    >
      {/* Navbar */}
      <Navbar />

      {/* Content  */}
      <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col px-6 pt-4 pb-6 md:px-10 md:pb-10">
        {/* header */}
        <div className="mb-4 flex shrink-0 flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className={`pr-4 text-[32px] text-black ${sora.className}`}>
              Order Workspace
            </h1>
            <p className="mt-1 text-[15px] font-medium text-black">
              Hello{" "}
              <span className="font-extrabold capitalize">
                {name || "User"}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            {canEditOrder(adminStatus, true) && (
              <Link
                href="/order_form"
                className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-[13px] font-bold tracking-wide text-white uppercase shadow-sm transition-colors hover:bg-primary/90"
              >
                <Plus className="h-4.5 w-4.5" strokeWidth={2.5} />
                CREATE NEW ORDER
              </Link>
            )}
          </div>
        </div>

        {/* Table*/}
        <TableBody
          orders={orders}
          adminStatus={adminStatus}
          currentYear={new Date().getFullYear()}
        />
      </div>
    </div>
  );
}
