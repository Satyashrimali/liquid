import { useState } from 'react';
import { GlassFooter, Select, TextField } from '../../src';
import { pickGlass } from '../data/glass';
import { FOOTER_COLUMNS, SOCIAL } from '../data/landingSamples';
import { Icon } from '../ui/Icon';
import { LogoMark } from '../ui/LogoMark';

export function FooterDemo({ p }) {
  const [lang, setLang] = useState('English');
  const columns = FOOTER_COLUMNS.slice(0, p.columns);

  return (
    <div className="max-h-[600px] w-full max-w-[1100px] overflow-y-auto">
      <GlassFooter
        {...pickGlass(p)}
        radius={p.radius}
        surface={p.surface}
        brand={
          <>
            <LogoMark /> Aurora
          </>
        }
        description={p.description ? 'An AI assistant for everyday work: write, plan, code and learn.' : undefined}
        brandExtra={
          p.brandExtra ? (
            <TextField
              placeholder="How can I help you today?"
              aria-label="Ask Aurora"
              size="sm"
              trailing={
                <span className="grid size-6 place-items-center rounded-[7px] bg-[#4f7cff] text-white">
                  <Icon name="arrowUp" size={14} />
                </span>
              }
            />
          ) : undefined
        }
        columns={columns}
        social={p.social ? SOCIAL.map((s) => ({ ...s, icon: <Icon name={s.icon} /> })) : []}
        actions={p.language ? <Select options={['English', 'Español', 'Français', 'Deutsch', '日本語']} value={lang} onChange={setLang} size="sm" aria-label="Language" leading={<Icon name="globe" size={15} />} className="w-40" /> : undefined}
        legal="© 2026 Aurora Labs, Inc."
        className="text-white"
        style={p.surface ? undefined : { background: 'rgb(10 10 12 / 0.82)', borderRadius: 28 }}
      />
    </div>
  );
}
