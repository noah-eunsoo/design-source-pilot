import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '@noah-eunsoo/react-ui';
import { Pin, Plus, Trash2 } from 'lucide-react';
import { IconButton } from './design-system/local/icon-button';
import styles from './App.module.css';

type Memo = { id: number; text: string; pinned: boolean };

const INITIAL: Memo[] = [
  { id: 1, text: '발표 자료에 넣을 화면 고르기', pinned: true },
  { id: 2, text: '우유, 달걀, 식빵 사기', pinned: false },
  { id: 3, text: '주말에 읽을 책 찾아보기', pinned: false },
];

export function App() {
  const [memos, setMemos] = useState(INITIAL);
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const [deleting, setDeleting] = useState<Memo | null>(null);
  const [dark, setDark] = useState(false);
  const nextId = useRef(INITIAL.length + 1);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  useEffect(() => {
    if (deleting) dialog.current?.showModal();
    else dialog.current?.close();
  }, [deleting]);

  const empty = text.trim() === '';

  function add(event: FormEvent) {
    event.preventDefault();
    // 입력창에서 Enter 를 눌러도 여기로 오므로, 버튼과 별개로 확인한다
    if (empty) return setMessage('내용을 적으면 추가할 수 있습니다.');
    setMemos([{ id: nextId.current++, text: text.trim(), pinned: false }, ...memos]);
    setText('');
    setMessage('메모를 추가했습니다.');
  }

  function togglePin(id: number) {
    setMemos(memos.map((memo) => (memo.id === id ? { ...memo, pinned: !memo.pinned } : memo)));
  }

  function remove() {
    setMemos(memos.filter((memo) => memo !== deleting));
    setDeleting(null);
    setMessage('메모를 삭제했습니다.');
  }

  const sorted = [...memos].sort((a, b) => Number(b.pinned) - Number(a.pinned));

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>메모</h1>
        <Button
          variant="secondary"
          size="sm"
          label={dark ? '라이트로 보기' : '다크로 보기'}
          onClick={() => setDark(!dark)}
        />
      </header>

      <form className={styles.form} onSubmit={add}>
        <label htmlFor="memo">새 메모</label>
        <div className={styles.row}>
          <input id="memo" value={text} onChange={(event) => setText(event.target.value)} />
          <Button
            type="submit"
            label="추가"
            iconStart={<Plus />}
            aria-disabled={empty}
            onDisabledClick={() => setMessage('내용을 적으면 추가할 수 있습니다.')}
          />
        </div>
        <p className={styles.message} role="status">
          {message}
        </p>
      </form>

      <ul className={styles.list}>
        {sorted.map((memo) => (
          <li key={memo.id} className={styles.card}>
            <p id={`memo-${memo.id}`}>{memo.text}</p>
            <div className={styles.actions}>
              {/* 아이콘은 지금 상태(채워진 핀 = 고정됨), 이름은 누르면 일어날 동작을 나타낸다 */}
              <IconButton
                variant="ghost"
                size="sm"
                label={memo.pinned ? '고정 풀기' : '고정'}
                icon={<Pin fill={memo.pinned ? 'currentColor' : 'none'} />}
                aria-describedby={`memo-${memo.id}`}
                onClick={() => togglePin(memo.id)}
              />
              <IconButton
                variant="ghost"
                size="sm"
                label="삭제"
                icon={<Trash2 />}
                aria-describedby={`memo-${memo.id}`}
                onClick={() => setDeleting(memo)}
              />
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="delete-title"
        onClose={() => setDeleting(null)}
      >
        <h2 id="delete-title">메모를 삭제할까요?</h2>
        <p>{deleting?.text}</p>
        <div className={styles.row}>
          <Button variant="secondary" label="취소" onClick={() => setDeleting(null)} />
          <Button variant="danger" label="삭제" onClick={remove} />
        </div>
      </dialog>
    </main>
  );
}
