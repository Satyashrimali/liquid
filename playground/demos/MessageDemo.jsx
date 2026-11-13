import { GlassAvatar, GlassMessage, GlassMessageActions, GlassThinkingBlock, Surface } from '../../src';
import { MARKDOWN_SAMPLES, THINKING_TEXT, USER_QUESTION } from '../data/chatContent';
import { chatSolidVars } from '../data/chatTheme';
import { pickGlass } from '../data/glass';
import { useFakeStream } from '../lib/useFakeStream';
import { LogoMark } from '../ui/LogoMark';

export function MessageDemo({ p }) {
  const { text, streaming, start } = useFakeStream(MARKDOWN_SAMPLES.answer);
  const glass = pickGlass(p);

  return (
    <Surface radius={24} className="flex w-[640px] max-w-full flex-col gap-6 p-6 text-white" style={chatSolidVars()}>
      <GlassMessage
        {...glass}
        role="user"
        content={USER_QUESTION}
        size={p.size}
        radius={p.radius}
        avatar={p.avatars ? <GlassAvatar name="Maya Okafor" size="sm" /> : undefined}
        name={p.meta ? 'You' : undefined}
        time={p.meta ? '10:24' : undefined}
        showActions={p.showActions}
        actions={<GlassMessageActions copyText={USER_QUESTION} onEdit={() => {}} />}
      />
      <GlassMessage
        {...glass}
        role="assistant"
        content={text}
        streaming={streaming}
        smooth={p.smooth}
        size={p.size}
        bubble={p.assistantBubble}
        radius={p.radius}
        avatar={p.avatars ? <LogoMark /> : undefined}
        name={p.meta ? 'Aurora' : undefined}
        time={p.meta ? '10:24' : undefined}
        showActions={p.showActions}
        markdownProps={{ codeBlock: { surface: false } }}
        thinking={p.thinking ? <GlassThinkingBlock duration={7} size={p.size === 'lg' ? 'md' : 'sm'}>{THINKING_TEXT}</GlassThinkingBlock> : undefined}
        actions={<GlassMessageActions copyText={MARKDOWN_SAMPLES.answer} onRetry={start} onFeedback={() => {}} />}
      />
    </Surface>
  );
}
