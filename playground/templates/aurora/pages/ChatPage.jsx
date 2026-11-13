import { Link, useOutletContext, useParams } from 'react-router';
import { EmptyState, GlassButton } from '../../../../src';
import { Icon } from '../../../ui/Icon';
import { APP } from '../auroraData';
import { useAurora } from '../auroraStore';
import { Conversation } from '../chat/Conversation';

/** One chat. */
export function ChatPage() {
  const { chatId } = useParams();
  const { state } = useAurora();
  const { openArtifact } = useOutletContext();
  const chat = state.chats.find((c) => c.id === chatId);

  if (!chat)
    return (
      <div className="grid min-h-full place-items-center p-6">
        <EmptyState
          icon={<Icon name="chat" />}
          title="This chat doesn’t exist"
          description="It may have been deleted."
          actions={
            <GlassButton prominent size="sm" as={Link} to={APP}>
              Start a new chat
            </GlassButton>
          }
          className="text-[#f5f4ef]"
        />
      </div>
    );

  return <Conversation key={chat.id} chat={chat} onOpenArtifact={openArtifact} />;
}
