import { Message, MessageActions, StreamingText, ThinkingBlock, toast } from '../../../../src';
import { ArtifactCard } from './ArtifactCard';

/**
 * One message of the conversation. Content is solid (the Message twin), as the
 * Design guidelines recommend for long lists; the actions under it use tooltips.
 */
export function ChatMessage({ message, live, onRetry, onOpenArtifact }) {
  if (message.role === 'user')
    return <Message role="user" content={message.content} colors={{ background: '#141413' }} actions={<MessageActions copyText={message.content} />} />;

  const writing = live && !message.thinkingActive;
  const thinking = message.thinking ? (
    <ThinkingBlock active={live && message.thinkingActive} duration={message.thinkingTime} size="sm">
      {message.thinking}
    </ThinkingBlock>
  ) : null;

  return (
    <Message
      role="assistant"
      thinking={thinking}
      streaming={live}
      actions={
        <div className="flex flex-col items-start gap-2">
          {message.stopped && <span className="text-[12px] text-white/50">Stopped</span>}
          <MessageActions copyText={message.content} onRetry={onRetry} onFeedback={(v) => v && toast.success('Thanks for the feedback')} />
        </div>
      }
    >
      <div className="flex w-full flex-col gap-4">
        {(message.content || writing) && <StreamingText text={message.content} streaming={writing} smooth markdownProps={{ codeBlock: { surface: false } }} />}
        {message.artifact && (message.content || !live) && <ArtifactCard title={message.artifact.title} writing={live} onOpen={onOpenArtifact} />}
      </div>
    </Message>
  );
}
