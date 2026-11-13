/** One colour scheme of the mini message box drawn by ThemePreview. */
export function ThemePreviewHalf({ t, text, style }) {
  return (
    <div className="absolute inset-0 grid place-items-center p-[9%]" style={{ background: t.bg, ...style }}>
      <div className="flex w-full flex-col gap-[0.6em] rounded-[10px] p-[0.7em] text-[10px] leading-tight" style={{ background: t.card, color: t.text, boxShadow: `0 0 0 1px ${t.line}` }}>
        <span className="truncate">{text}</span>
        <span className="flex items-center justify-between" style={{ color: t.muted }}>
          <span>Aurora Pro ⌄</span>
          <span className="grid size-[1.7em] place-items-center rounded-[6px] bg-[#4f7cff] text-white">↑</span>
        </span>
      </div>
    </div>
  );
}
