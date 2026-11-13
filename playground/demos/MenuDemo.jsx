import { useState } from "react";
import { GlassButton, GlassMenu } from "../../src";
import { pickColors, pickGlass } from "../data/glass";
import { Icon } from "../ui/Icon";

export function MenuDemo({ p }) {
  const [pinned, setPinned] = useState(true);
  const [picked, setPicked] = useState(null);
  const items = [
    p.groupLabels && { type: "label", label: "File" },
    {
      label: "Share",
      icon: p.icons ? <Icon name="share" /> : undefined,
      shortcut: p.shortcuts ? "⌘S" : undefined,
    },
    {
      label: "Duplicate",
      icon: p.icons ? <Icon name="copy" /> : undefined,
      shortcut: p.shortcuts ? "⌘D" : undefined,
      description: p.descriptions ? "Makes a copy in this folder" : undefined,
    },
    {
      label: "Pinned",
      checked: pinned,
      keepOpen: true,
      onSelect: () => setPinned((v) => !v),
    },
    p.submenus
      ? {
          label: "Move to",
          icon: p.icons ? <Icon name="folder" /> : undefined,
          disabled: p.disableOne,
          items: [
            { label: "Website redesign" },
            { label: "Q4 planning" },
            {
              label: "Archive",
              items: [{ label: "2025" }, { label: "2024" }],
            },
          ],
        }
      : { label: "Move to…", disabled: p.disableOne },
    { type: "separator" },
    p.groupLabels && { type: "label", label: "Danger zone" },
    {
      label: "Delete",
      icon: p.icons ? <Icon name="close" /> : undefined,
      tone: "negative",
      color: p.dangerColor || undefined,
    },
  ].filter(Boolean);

  return (
    <div className="flex flex-col items-center gap-3">
      <GlassMenu
        {...pickGlass(p)}
        key={p.placement}
        radius={p.radius}
        placement={p.placement}
        size={p.size}
        items={items}
        onSelect={(item) => item.checked === undefined && setPicked(item.label)}
        colors={pickColors({ hover: p.hoverColor })}
        className="text-white"
        trigger={
          <GlassButton size="lg" className="text-white">
            Options <Icon name="menu" size={18} />
          </GlassButton>
        }
      />
      {picked && (
        <p className="m-0 text-[13px] text-white/80 drop-shadow">
          Picked “{picked}”
        </p>
      )}
    </div>
  );
}
