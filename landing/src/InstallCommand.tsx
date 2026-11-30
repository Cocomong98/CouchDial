import { useState } from 'react';

const command = [
  'brew tap Cocomong98/mactv https://github.com/Cocomong98/CouchDial.git',
  'brew install --cask Cocomong98/mactv/mactv-custom',
].join('\n');

export function InstallCommand() {
  const [status, setStatus] = useState('');

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus('설치 명령을 복사했어요.');
    } catch {
      setStatus('명령을 선택해 직접 복사해 주세요.');
    }
  }

  return (
    <>
      <pre><code id="brew-command">{command}</code></pre>
      <button className="button outline" id="copy-brew" type="button"
        hidden={!navigator.clipboard?.writeText} onClick={copyCommand}>
        설치 명령 복사
      </button>
      <p className="copy-status" id="copy-status" role="status">{status}</p>
    </>
  );
}
