/**
 * 원본: @noah-eunsoo/react-ui@1.0.0 (Button)
 * 복사한 이유: Button은 글자를 항상 보여 주고, 감싸서 숨기려면 약속되지 않은 안쪽 구조에 기대야 한다
 * 이슈: https://github.com/noah-eunsoo/design-source/issues/7
 */
import {
  forwardRef,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type MouseEventHandler,
} from 'react';
import { LoaderCircle } from 'lucide-react';
import type { IconButtonBaseProps } from './icon-button.props';
import { getIconButtonState } from './icon-button.state';
import styles from './IconButton.module.css';

export type IconButtonProps = IconButtonBaseProps &
  // 이름은 label 하나로만 정한다. aria-label 을 넘겨도 label 이 쓰인다
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof IconButtonBaseProps | 'children' | 'aria-label'
  > & {
    /**
     * `aria-disabled` 버튼을 눌렀을 때. 왜 누를 수 없는지 안내하는 용도다.
     * `disabled` · `loading` 이면 호출되지 않는다.
     */
    onDisabledClick?: MouseEventHandler<HTMLButtonElement>;
  };

const isTrue = (value: unknown) => value === true || value === 'true';

/**
 * 아이콘만 있는 버튼. 상태가 바뀌면 `icon` 과 `label` 을 함께 바꾼다(고정 ↔ 고정 풀기).
 * 비활성 · 처리 중 · 포커스의 동작은 Button과 같다.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(props, ref) {
    const {
      icon,
      label,
      variant = 'primary',
      size = 'md',
      disabled = false,
      loading = false,
      loadingLabel = '처리 중',
      type = 'button',
      className,
      onClickCapture,
      onDisabledClick,
      'aria-disabled': ariaDisabled,
      ...rest
    } = props;

    const { state, blocked } = getIconButtonState({
      disabled,
      loading,
      ariaDisabled: isTrue(ariaDisabled),
    });
    const isLoading = state === 'loading';

    // 네이티브 <button>은 Enter · Space 도 click 으로 보내므로 여기서 세 입력을 모두 막는다.
    // 버튼에 닿기 전(capture)에 멈춰야 onClick 과 부모의 클릭 처리가 모두 실행되지 않는다.
    const handleClickCapture = (event: MouseEvent<HTMLButtonElement>) => {
      if (!blocked) {
        onClickCapture?.(event);
        return;
      }
      event.preventDefault(); // type="submit" · "reset" 의 폼 동작을 막는다
      event.stopPropagation();
      if (!isLoading) onDisabledClick?.(event);
    };

    return (
      <button
        {...rest}
        ref={ref}
        // 복사본이라 data-ds 가 아니라 data-ds-local 을 쓴다. Button에 맞춘 스타일이 여기에 적용되지 않게 한다
        data-ds-local="icon-button"
        data-variant={variant}
        data-size={size}
        data-ds-state={state}
        type={type}
        className={[styles.root, styles[variant], styles[size], className]
          .filter(Boolean)
          .join(' ')}
        disabled={disabled}
        aria-label={isLoading ? `${label} ${loadingLabel}` : label}
        aria-disabled={blocked ? true : undefined}
        aria-busy={isLoading ? true : undefined}
        onClickCapture={handleClickCapture}
      >
        <span className={isLoading ? styles.spinner : styles.icon} aria-hidden="true">
          {isLoading ? <LoaderCircle /> : icon}
        </span>
      </button>
    );
  },
);
