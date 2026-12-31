/**
 * 원본: @noah-eunsoo/react-ui@1.0.0 (Button)
 * 복사한 이유: Button은 글자를 항상 보여 주고, 감싸서 숨기려면 약속되지 않은 안쪽 구조에 기대야 한다
 * 이슈: https://github.com/noah-eunsoo/design-source/issues/7
 */
// 상태 로직. 화면 코드(React)와 나눈다. 이 파일은 프레임워크를 import하지 않는다.

export type IconButtonState = 'default' | 'disabled' | 'loading';

export interface IconButtonStateInput {
  disabled: boolean;
  loading: boolean;
  /** 서비스가 직접 넘긴 aria-disabled */
  ariaDisabled: boolean;
}

export interface IconButtonStateResult {
  /** data-ds-state 값. hover · pressed · focus 는 CSS로 고를 수 있어 넣지 않는다 */
  state: IconButtonState;
  /** 누르기를 코드에서 막아야 하는지. disabled 는 브라우저가 막으므로 false */
  blocked: boolean;
}

/** disabled 와 loading 이 함께면 disabled 가 우선한다 */
export function getIconButtonState(input: IconButtonStateInput): IconButtonStateResult {
  if (input.disabled) return { state: 'disabled', blocked: false };
  if (input.loading) return { state: 'loading', blocked: true };
  // aria-disabled 는 브라우저가 동작을 막아 주지 않으므로 코드에서 막는다
  return { state: 'default', blocked: input.ariaDisabled };
}
