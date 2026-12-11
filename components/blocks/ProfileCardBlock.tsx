import { Hub } from "@/components/site/hub"
import type { CustomProfileCardBlock } from "@/lib/cms/blocks"

export function ProfileCardBlock({ block }: { block: CustomProfileCardBlock }) {
  return (
    <article className="flex w-full max-w-sm flex-col gap-3.5 rounded-[22px] border bg-white p-6 shadow-[0_40px_80px_-40px_rgba(22,10,58,0.35)]">
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className="grid size-16 place-items-center rounded-full bg-violet text-[22px] font-bold text-white"
        >
          {block.initials}
        </span>
        {block.is_example && (
          <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
            Example profile
          </span>
        )}
      </div>
      <div>
        <h3 className="flex items-center gap-2 text-[22px] font-bold tracking-tight">
          {block.name}
          <Hub size={22} />
        </h3>
        <p className="text-[15px] text-muted-foreground">
          {[block.role, block.organisation].filter(Boolean).join(" · ")}
        </p>
      </div>
      {block.tags && (
        <ul className="flex flex-wrap gap-1.5">
          {block.tags.map((tag) => (
            <li key={tag.label} className="rounded-full bg-muted px-2.5 py-1 text-[13px]">
              {tag.label}
            </li>
          ))}
        </ul>
      )}
      {block.details && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          {block.details.map((detail) => (
            <div key={detail.label} className="contents">
              <dt className="text-muted-foreground">{detail.label}</dt>
              <dd className="break-words">{detail.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {block.status && (
        <p className="flex items-center gap-2 text-sm">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#0fa36b]" />
          {block.status}
        </p>
      )}
    </article>
  )
}
