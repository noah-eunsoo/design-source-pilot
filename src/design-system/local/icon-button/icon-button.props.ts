/**
 * 원본: @noah-eunsoo/react-ui@1.0.0 (Button)
 * 복사한 이유: Button은 글자를 항상 보여 주고, 감싸서 숨기려면 약속되지 않은 안쪽 구조에 기대야 한다
 * 이슈: https://github.com/noah-eunsoo/design-source/issues/7
 */
import type { ReactNode } from 'react';

export type IconButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonBaseProps {
  /** 아이콘 하나(필수). Lucide 아이콘 권장. 스크린리더는 읽지 않는다 */
  icon: ReactNode;
  /** 버튼의 이름(필수). 화면에 보이지 않고 스크린리더가 읽는다. 아이콘의 모양이 아니라 동작으로 쓴다(예: "삭제") */
  label: string;
  /** 강조 정도. primary 주요 동작, secondary 보조 동작, ghost 낮은 강조, danger 되돌리기 어려운 동작 */
  variant?: IconButtonVariant;
  /** 지름과 아이콘 크기. sm 32px, md 40px, lg 48px */
  size?: IconButtonSize;
  /** 비활성. 누를 수 없고 포커스도 받지 않는다 */
  disabled?: boolean;
  /** 처리 중. 아이콘 자리에 스피너를 보이고 누를 수 없지만 포커스는 유지한다 */
  loading?: boolean;
  /** loading일 때 이름 뒤에 붙는 문구 (예: "삭제 처리 중") */
  loadingLabel?: string;
  /** HTML button type. 기본값 button (폼 안에서 의도치 않은 제출 방지) */
  type?: 'button' | 'submit' | 'reset';
}
