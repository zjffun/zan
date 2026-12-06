import { getCurrentUser } from "@/lib/dal";
import { getViewerState } from "@/lib/posts";
import type { PostCardData } from "@/lib/types";
import { PostCard } from "./PostCard";

/** Single-column feed with the viewer's likes. Reads cookies: render inside <Suspense>. */
export async function PostList({ items }: { items: PostCardData[] }) {
  const user = await getCurrentUser();
  const state = await getViewerState(
    items.map((post) => post.id),
    user?.id ?? null,
  );
  const liked = new Set(state.liked);
  return (
    <div className="mx-auto max-w-2xl divide-y divide-line">
      {items.map((post) => (
        <PostCard key={post.id} post={post} liked={liked.has(post.id)} signedIn={Boolean(user)} />
      ))}
    </div>
  );
}
