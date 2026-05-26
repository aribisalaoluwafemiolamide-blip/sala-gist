import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminPostForm } from "@/components/admin/AdminPostForm";

export default async function NewPostPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return <AdminPostForm mode="create" />;
}
