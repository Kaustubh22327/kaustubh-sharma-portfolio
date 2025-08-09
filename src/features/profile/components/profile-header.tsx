import { SimpleTooltip } from "@/components/ui/tooltip";
import { USER } from "@/data/user";
import { cn } from "@/lib/utils";
import { FlipSentences } from "@/registry/flip-sentences";


import { VerifiedIcon } from "./verified-icon";

export function ProfileHeader() {
  return (
    <div className="screen-line-after flex border-x border-edge">
      <div className="shrink-0 border-r border-edge">
        <div className="mx-[2px] my-[3px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="size-32 rounded-full ring-1 ring-border ring-offset-2 ring-offset-background select-none sm:size-40"
            alt={`${USER.displayName}'s avatar`}
            src={USER.avatar}
            fetchPriority="high"
          />
        </div>

        {/* Flag of India */}
        <svg
          className="absolute top-0 -left-px h-8 sm:h-9"
          viewBox="0 0 30 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Saffron (top stripe) */}
          <rect width="30" height="6.67" fill="#FF9933" />
          {/* White (middle stripe) */}
          <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
          {/* Green (bottom stripe) */}
          <rect y="13.34" width="30" height="6.66" fill="#138808" />
          {/* Ashoka Chakra (wheel) in center */}
          <circle cx="15" cy="10" r="2" fill="#000080" />
          <circle cx="15" cy="10" r="1.5" fill="#FFFFFF" />
          <circle cx="15" cy="10" r="0.8" fill="#000080" />
          {/* Wheel spokes */}
          <g stroke="#000080" strokeWidth="0.3">
            <line x1="15" y1="8" x2="15" y2="12" />
            <line x1="13" y1="10" x2="17" y2="10" />
            <line x1="13.5" y1="8.5" x2="16.5" y2="11.5" />
            <line x1="13.5" y1="11.5" x2="16.5" y2="8.5" />
          </g>
        </svg>
      </div>

      <div className="flex flex-1 flex-col">
        <div
          className={cn(
            "flex grow items-end pb-1 pl-4",
            "bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] [--pattern-foreground:var(--color-edge)]/56"
          )}
        >
          <div className="line-clamp-1 font-mono text-xs text-zinc-300 select-none max-sm:hidden dark:text-zinc-800">
            {"text-3xl "}
            <span className="inline dark:hidden">text-zinc-950</span>
            <span className="hidden dark:inline">text-zinc-50</span>
            {" font-medium"}
          </div>
        </div>

        <div className="border-t border-edge">
          <h1 className="flex items-center pl-4 text-3xl font-semibold">
            {USER.displayName}
            &nbsp;
            <SimpleTooltip content="Verified">
              <VerifiedIcon className="size-[0.6em] translate-y-px text-info" />
            </SimpleTooltip>

          </h1>

          <div className="h-12 border-t border-edge py-1 pl-4 sm:h-auto">
            <FlipSentences sentences={USER.flipSentences} />
          </div>
        </div>
      </div>
    </div>
  );
}
