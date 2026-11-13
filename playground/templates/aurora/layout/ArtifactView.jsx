import { useState } from 'react';
import { Button, GlassArtifactPanel, Markdown, toast } from '../../../../src';
import { Icon } from '../../../ui/Icon';

/** The side panel showing an assistant-made document (an artifact) with its versions. */
export function ArtifactView({ artifact, streaming, onClose }) {
  const versions = artifact.versions ?? [artifact.content ?? ''];
  const [version, setVersion] = useState(versions.length);
  const source = versions[version - 1] ?? '';

  return (
    <GlassArtifactPanel
      title={artifact.title}
      subtitle={`Document · ${versions.length} version${versions.length > 1 ? 's' : ''}`}
      preview={
        <div className="p-6">
          <Markdown className="text-[#f5f4ef]" codeBlock={{ surface: false }}>
            {source}
          </Markdown>
        </div>
      }
      code={source}
      language={artifact.language ?? 'markdown'}
      versions={versions.length}
      version={version}
      onVersionChange={setVersion}
      streaming={streaming}
      actions={
        <Button
          size="sm"
          aria-label="Copy document"
          title="Copy document"
          onClick={async () => {
            await navigator.clipboard?.writeText(source).catch(() => {});
            toast.success('Copied to the clipboard');
          }}
          className="px-2.5"
        >
          <Icon name="copy" size={15} />
        </Button>
      }
      menu={[
        { value: 'md', label: 'Download as Markdown', icon: <Icon name="download" /> },
        { value: 'publish', label: 'Publish', icon: <Icon name="globe" /> },
      ]}
      onMenuSelect={(item) => {
        if (item.value === 'md') {
          const url = URL.createObjectURL(new Blob([source], { type: 'text/markdown' }));
          const a = document.createElement('a');
          a.href = url;
          a.download = `${artifact.title}.md`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } else toast.info('Publishing isn’t part of this template');
      }}
      onClose={onClose}
      className="text-[#f5f4ef]"
    />
  );
}
