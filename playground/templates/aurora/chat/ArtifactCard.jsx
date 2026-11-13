import { Icon } from '../../../ui/Icon';

/** A card inside a reply that opens the generated document in the side panel. */
export function ArtifactCard({ title, onOpen, writing }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full max-w-md cursor-pointer items-center gap-3 rounded-[16px] border border-white/10 bg-[#30302e] p-3 text-left text-inherit transition hover:border-white/20 hover:bg-[#363633] focus-visible:outline-2 focus-visible:outline-[#7c8cff]"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-[#7c8cff]/15 text-[#a5b4ff]">
        <Icon name="doc" size={20} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-[14px] font-medium">{title}</span>
        <span className="text-[12px] text-white/55">{writing ? 'Writing…' : 'Document · Click to open'}</span>
      </span>
    </button>
  );
}
