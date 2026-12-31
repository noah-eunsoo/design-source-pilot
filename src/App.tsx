import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Accordion,
  AccordionItem,
  Button,
  Checkbox,
  Dialog,
  IconButton,
  Input,
  Label,
  Radio,
  Select,
  Textarea,
  Tooltip,
  focusWithRing,
} from '@noah-eunsoo/react-ui';
import { Pin, Plus, Trash2 } from 'lucide-react';
import styles from './App.module.css';

type Memo = { id: number; title: string; body: string; pinned: boolean; done: boolean };
type View = 'all' | 'pinned';
type Sort = 'new' | 'old' | 'title';

const INITIAL: Memo[] = [
  {
    id: 4,
    title: '발표 자료에 넣을 화면 고르기',
    body: '메모 화면의 라이트와 다크를 한 장씩',
    pinned: true,
    done: false,
  },
  { id: 3, title: '우유, 달걀, 식빵 사기', body: '', pinned: false, done: false },
  { id: 2, title: '주말에 읽을 책 찾아보기', body: '', pinned: false, done: false },
  { id: 1, title: '회의실 예약하기', body: '4명, 오후 2시', pinned: false, done: true },
];

// 고정한 메모는 정렬과 상관없이 위에 둔다
const COMPARE: Record<Sort, (a: Memo, b: Memo) => number> = {
  new: (a, b) => b.id - a.id,
  old: (a, b) => a.id - b.id,
  title: (a, b) => a.title.localeCompare(b.title, 'ko'),
};

// 지금 포커스 라인이 보이는지. 두 속성은 focusWithRing 이 붙인다
const RING = ":focus-visible:not([data-focus-hidden='true']), [data-focus-visible='true']";

const NEED_TITLE = '제목을 적으면 추가할 수 있습니다.';

export function App() {
  const [memos, setMemos] = useState(INITIAL);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState(false);
  const [message, setMessage] = useState('');
  const [view, setView] = useState<View>('all');
  const [sort, setSort] = useState<Sort>('new');
  // 닫히는 동안에도 내용이 남아 있도록 여닫는 상태와 지울 메모를 나눈다
  const [deleting, setDeleting] = useState<Memo | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [dark, setDark] = useState(false);
  const nextId = useRef(INITIAL.length + 1);
  const titleRef = useRef<HTMLInputElement>(null);
  const nextFocus = useRef<{ id: string; showRing: boolean } | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  // 완료하거나 삭제한 메모는 그 자리에서 사라진다. 키보드 사용자가 자리를 잃지 않게 옆 메모로 옮긴다
  useEffect(() => {
    const next = nextFocus.current;
    nextFocus.current = null;
    if (next) focusWithRing(document.getElementById(next.id), { showRing: next.showRing });
  }, [memos]);

  function add(event: FormEvent) {
    event.preventDefault();
    if (title.trim() === '') {
      setError(true);
      setMessage('');
      focusWithRing(titleRef.current, { showRing: true });
      return;
    }
    const memo = { title: title.trim(), body: body.trim(), pinned: false, done: false };
    setMemos([{ id: nextId.current++, ...memo }, ...memos]);
    setTitle('');
    setBody('');
    setMessage('메모를 추가했습니다.');
  }

  function change(id: number, next: Partial<Memo>) {
    setMemos(memos.map((memo) => (memo.id === id ? { ...memo, ...next } : memo)));
  }

  /** 목록에서 사라질 메모의 다음(없으면 이전) 메모를 기억해 둔다. 옆이 없으면 제목 칸으로 간다 */
  function leave(memo: Memo) {
    const list = memo.done ? done : open;
    const at = list.findIndex((other) => other.id === memo.id);
    const next = list[at + 1] ?? list[at - 1];
    nextFocus.current = {
      id: next ? `memo-${next.id}` : 'title',
      showRing: document.activeElement?.matches(RING) ?? false,
    };
  }

  function askDelete(memo: Memo) {
    setDeleting(memo);
    setConfirming(true);
  }

  function remove() {
    if (deleting) leave(deleting);
    setMemos(memos.filter((memo) => memo.id !== deleting?.id));
    setConfirming(false);
    setMessage('메모를 삭제했습니다.');
  }

  const shown = memos
    .filter((memo) => view === 'all' || memo.pinned)
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || COMPARE[sort](a, b));
  const open = shown.filter((memo) => !memo.done);
  const done = shown.filter((memo) => memo.done);

  const card = (memo: Memo) => (
    <li key={memo.id} className={styles.card}>
      <div className={styles.text}>
        <Checkbox
          id={`memo-${memo.id}`}
          label={memo.title}
          checked={memo.done}
          onChange={(event) => {
            leave(memo);
            change(memo.id, { done: event.target.checked });
          }}
        />
        {memo.body && <p className={styles.body}>{memo.body}</p>}
      </div>
      <div className={styles.actions}>
        {/* 아이콘은 지금 상태(채워진 핀 = 고정됨), 이름은 누르면 일어날 동작을 나타낸다 */}
        <Tooltip content={memo.pinned ? '고정 풀기' : '위에 고정'}>
          <IconButton
            variant="ghost"
            size="sm"
            label={memo.pinned ? `${memo.title} 고정 풀기` : `${memo.title} 위에 고정`}
            icon={<Pin fill={memo.pinned ? 'currentColor' : 'none'} />}
            onClick={() => change(memo.id, { pinned: !memo.pinned })}
          />
        </Tooltip>
        <Tooltip content="삭제">
          <IconButton
            variant="ghost"
            size="sm"
            label={`${memo.title} 삭제`}
            icon={<Trash2 />}
            onClick={() => askDelete(memo)}
          />
        </Tooltip>
      </div>
    </li>
  );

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

      <form className={styles.form} onSubmit={add} noValidate>
        <div className={styles.field}>
          <Label htmlFor="title" label="제목" showRequired />
          <Input
            id="title"
            ref={titleRef}
            fullWidth
            required
            value={title}
            invalid={error}
            aria-describedby={error ? 'title-error' : undefined}
            onChange={(event) => {
              setTitle(event.target.value);
              setError(false);
            }}
          />
          {error && (
            <p id="title-error" className={styles.error}>
              {NEED_TITLE}
            </p>
          )}
        </div>
        <div className={styles.field}>
          <Label htmlFor="body" label="내용" />
          <Textarea
            id="body"
            fullWidth
            rows={2}
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
        </div>
        <div className={styles.submit}>
          <p className={styles.message} role="status">
            {message}
          </p>
          <Button type="submit" label="추가" iconStart={<Plus />} />
        </div>
      </form>

      <div className={styles.toolbar}>
        <fieldset className={styles.group}>
          <legend>보기</legend>
          <Radio
            label="전체"
            name="view"
            checked={view === 'all'}
            onChange={() => setView('all')}
          />
          <Radio
            label="고정한 메모"
            name="view"
            checked={view === 'pinned'}
            onChange={() => setView('pinned')}
          />
        </fieldset>
        <div className={styles.group}>
          <Label htmlFor="sort" label="정렬" />
          <Select
            id="sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
          >
            <option value="new">최신순</option>
            <option value="old">오래된 순</option>
            <option value="title">제목순</option>
          </Select>
        </div>
      </div>

      {open.length > 0 ? (
        <ul className={styles.list}>{open.map(card)}</ul>
      ) : (
        <p className={styles.empty}>
          {view === 'pinned' ? '고정한 메모가 없습니다.' : '할 일이 없습니다.'}
        </p>
      )}

      {done.length > 0 && (
        <Accordion className={styles.done} headingLevel="2">
          <AccordionItem itemId="done" heading={`완료한 메모 ${done.length}개`}>
            <ul className={styles.list}>{done.map(card)}</ul>
          </AccordionItem>
        </Accordion>
      )}

      <Dialog
        open={confirming}
        heading="메모를 삭제할까요?"
        onCloseRequest={() => setConfirming(false)}
        aria-describedby="delete-note"
        actions={
          <>
            <Button variant="secondary" label="취소" onClick={() => setConfirming(false)} />
            <Button variant="danger" label="삭제" onClick={remove} />
          </>
        }
      >
        <p id="delete-note" className={styles.note}>
          ‘{deleting?.title}’ 메모를 삭제하면 되돌릴 수 없습니다.
        </p>
      </Dialog>
    </main>
  );
}
