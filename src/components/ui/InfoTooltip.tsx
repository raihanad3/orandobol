import { Info } from 'lucide-react';
import { Tooltip } from 'radix-ui';
import { cn } from '../../utils/cn';

interface InfoTooltipProps {
  label: string;
  content: string;
  className?: string;
  iconClassName?: string;
}

export function InfoTooltip({
  label,
  content,
  className,
  iconClassName,
}: InfoTooltipProps) {
  return (
    <Tooltip.Root delayDuration={180}>
      <Tooltip.Trigger asChild>
        <button
          type="button"
          aria-label={label}
          className={cn(
            'inline-flex h-5 w-5 items-center justify-center rounded-full text-[#586360] transition-colors hover:bg-[#EAF3F0] hover:text-[#0F2C26] focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none',
            className,
          )}
        >
          <Info className={cn('h-3.5 w-3.5', iconClassName)} aria-hidden="true" />
        </button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          sideOffset={6}
          className="z-50 max-w-xs rounded-xl border border-white/15 bg-[#0F2C26] px-3 py-2 text-xs leading-relaxed text-[#F8F7F4] shadow-lg"
        >
          {content}
          <Tooltip.Arrow className="fill-[#0F2C26]" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
