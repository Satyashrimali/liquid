import { GlassButton, GlassStreamingText, Surface } from '../../src';
import { MARKDOWN_SAMPLES } from '../data/chatContent';
import { chatSolidVars } from '../data/chatTheme';
import { pickGlass } from '../data/glass';
import { useFakeStream } from '../lib/useFakeStream';
import { Icon } from '../ui/Icon';

export function StreamingTextDemo({ p }) {
  const { text, streaming, start, stop } = useFakeStream(MARKDOWN_SAMPLES.code, { chunk: [p.chunk, p.chunk * 4], interval: 120 });

  return (
    <div className="flex w-[640px] max-w-full flex-col items-center gap-3">
      <Surface radius={24} className="min-h-[220px] w-full p-6 text-white" style={chatSolidVars()}>
        <GlassStreamingText {...pickGlass(p)} text={text} streaming={streaming} smooth={p.smooth} speed={p.speed} markdown={p.markdown} caret={p.caret} size={p.size} markdownProps={{ codeBlock: { surface: false } }} />
      </Surface>
      <div className="flex gap-2">
        <GlassButton size="sm" className="text-white" onClick={start}>
          <Icon name="play" size={14} /> {text && !streaming ? 'Replay' : 'Start'}
        </GlassButton>
        <GlassButton size="sm" className="text-white" onClick={stop} disabled={!streaming}>
          <Icon name="pause" size={14} /> Stop
        </GlassButton>
      </div>
    </div>
  );
}
