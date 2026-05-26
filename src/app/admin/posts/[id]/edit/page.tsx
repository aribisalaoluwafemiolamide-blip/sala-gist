import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getPostById } from "@/lib/posts";
import { AdminPostForm } from "@/components/admin/AdminPostForm";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: Props) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const post = await getPostById(id);
  if (!post) {
    notFound();
  }

  return <AdminPostForm mode="edit" postId={id} initialPost={post} />;
}
