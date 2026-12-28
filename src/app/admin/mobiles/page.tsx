import { redirect } from "next/navigation";
import { AdminMobilesClient } from "@/components/admin/AdminMobilesClient";
import { verifyAdminSession } from "@/lib/auth";
import { querySmartphones } from "@/lib/smartphones-repo";

export const dynamic = "force-dynamic";

export default async function AdminMobilesPage() {
  const session = await verifyAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const initial = await querySmartphones({
    sort: "latest",
    page: 1,
    limit: 60,
  });

  return (
    <AdminMobilesClient
      username={session.username}
      initialItems={initial.items}
      initialTotal={initial.total}
    />
  );
}
