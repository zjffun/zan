import Link from "next/link";
import { buildHref } from "@/lib/feed";

/** Nearby page links for a list. `params` are the other query parameters to keep. */
export function Pager({
  path,
  page,
  hasMore,
  totalPages,
  params = {},
}: {
  path: string;
  page: number;
  hasMore: boolean;
  totalPages?: number;
  params?: Record<string, string | number | null | undefined>;
}) {
  if (page <= 1 && !hasMore) return null;
  const firstNearby = Math.max(1, page - 2);
  const lastNearby = totalPages == null ? page + Number(hasMore) : Math.min(totalPages, Math.max(3, page + 1));
  const pages = totalPages != null && totalPages <= 7
    ? Array.from({ length: totalPages }, (_, i) => i + 1)
    : Array.from({ length: lastNearby - firstNearby + 1 }, (_, i) => firstNearby + i);
  const numbers = [...new Set([1, ...pages, ...(totalPages ? [totalPages] : [])])];
  const href = (target: number) => buildHref(path, { ...params, page: target });
  return (
    <nav aria-label="分页" className="mx-auto mt-2 flex max-w-2xl flex-wrap items-center justify-center gap-1 border-t border-line pt-4 pb-6 sm:gap-2">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className="btn btn-sm">
          上一页
        </Link>
      ) : null}
      {numbers.flatMap((number, index) => [
        ...(index > 0 && number - numbers[index - 1] > 1
          ? [<span key={`gap-${number}`} aria-hidden className="px-1 text-muted">…</span>]
          : []),
        number === page ? (
        <span key={number} aria-current="page" aria-label={`第 ${number} 页`} className="btn btn-sm btn-primary min-w-9 tabular-nums">
          {number}
        </span>
      ) : (
        <Link key={number} href={href(number)} aria-label={`第 ${number} 页`} className="btn btn-sm min-w-9 tabular-nums">
          {number}
        </Link>
        ),
      ])}
      {hasMore ? (
        <Link href={href(page + 1)} rel="next" className="btn btn-sm">
          下一页
        </Link>
      ) : null}
    </nav>
  );
}
