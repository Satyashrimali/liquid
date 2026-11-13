import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../../../../src';
import { Icon } from '../../../ui/Icon';
import { APP, SUGGESTIONS } from '../auroraData';
import { titleFor } from '../auroraReplies';
import { uid, useAurora } from '../auroraStore';
import { Composer } from '../chat/Composer';
import { BrandMark } from '../parts/BrandMark';

const greeting = () => {
  const h = new Date().getHours();
  return h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};

/** The empty start screen: a greeting, the message box and some ideas. */
export function NewChatPage() {
  const { state, dispatch, send } = useAurora();
  const navigate = useNavigate();
  const [draft, setDraft] = useState('');
  const firstName = state.user.name.split(' ')[0];

  const start = (text) => {
    const id = uid('c');
    dispatch({ type: 'newChat', id, title: titleFor(text) });
    send(id, text);
    navigate(`${APP}/chat/${id}`);
  };

  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-8 px-4 pt-6 pb-16 sm:px-6">
      <h2 className="m-0 flex items-center gap-3 text-center font-serif text-[clamp(30px,5vw,42px)] font-normal tracking-tight text-[#f5f4ef]">
        <BrandMark size={34} /> {greeting()}, {firstName}
      </h2>
      <div className="w-full max-w-[680px]">
        <Composer value={draft} onChange={setDraft} onSend={start} placeholder="How can I help you today?" autoFocus />
      </div>
      <div className="flex max-w-[680px] flex-wrap justify-center gap-2">
        {SUGGESTIONS.map((s) => (
          <Button key={s.label} size="sm" onClick={() => setDraft(s.prompt)} className="text-[#f5f4ef]/85" style={{ '--lg-solid': '#30302e' }}>
            <Icon name={s.icon} size={15} /> {s.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
