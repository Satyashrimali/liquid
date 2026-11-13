import { GlassButton, GlassMarkdown, Surface } from '../../src';
import { MARKDOWN_SAMPLES } from '../data/chatContent';
import { chatSolidVars } from '../data/chatTheme';
import { pickGlass } from '../data/glass';
import { useFakeStream } from '../lib/useFakeStream';
import { Icon } from '../ui/Icon';

export function MarkdownDemo({ p }) {
  const source = MARKDOWN_SAMPLES[p.sample] ?? MARKDOWN_SAMPLES.everything;
  const { text, streaming, start } = useFakeStream(source);

  return (
    <div className="flex w-[680px] max-w-full flex-col items-center gap-3">
      <Surface radius={24} className="max-h-[440px] w-full overflow-y-auto p-6 text-white" style={chatSolidVars()}>
        <GlassMarkdown {...pickGlass(p)} key={p.sample} size={p.size} streaming={streaming} codeBlock={{ surface: p.codeSurface, lineNumbers: p.lineNumbers }}>
          {text}
        </GlassMarkdown>
      </Surface>
      <GlassButton size="sm" className="text-white" onClick={start} disabled={streaming}>
        <Icon name="play" size={14} /> Stream it in
      </GlassButton>
    </div>
  );
}
