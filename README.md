# design-source-pilot

[design-source](https://github.com/noah-eunsoo/design-source)를 실제 서비스처럼 설치해서 써 보는 저장소입니다. 간단한 메모 화면 하나로 확인합니다.

- 컴포넌트는 `@noah-eunsoo/react-ui` 하나로 설치합니다. 디자인 토큰은 함께 설치됩니다. 컴포넌트 코드는 고치지 않습니다.
- 아이콘만 있는 버튼(`IconButton`)은 이 저장소에서 복사본으로 먼저 써 본 뒤 design-source에 [역기여](https://github.com/noah-eunsoo/design-source/issues/7)했습니다. `react-ui` 1.1.0부터 패키지의 것을 쓰고, 복사본은 지웠습니다.
- `react-ui` 1.2.0의 컴포넌트 11개를 모두 씁니다. 새 메모는 `Label` · `Input` · `Textarea`, 완료 표시는 `Checkbox`, 보기와 정렬은 `Radio` · `Select`, 완료한 메모는 `Accordion`, 삭제 확인은 `Dialog`, 아이콘 버튼의 설명은 `Tooltip`입니다.
- `react-ui` 2.0.0에서 바뀐 속성 이름을 씁니다. `Label`의 `showRequired`, `AccordionItem`의 `itemId` · `heading`, `Dialog`의 `heading` · `onCloseRequest`입니다. 옛 이름과 이유는 [속성 규칙](https://noah-eunsoo.github.io/design-source/props/)에 있습니다.
- 브랜드 색은 `src/theme.css`에서만 바꿉니다(보라색).

| 라이트 | 다크 |
| --- | --- |
| ![라이트 모드의 메모 화면](docs/memo-light.png) | ![다크 모드의 메모 화면](docs/memo-dark.png) |

## 실행

**설치하려면 각자 `read:packages` 권한의 GitHub 토큰이 필요합니다.** 이 저장소는 공개지만 `@noah-eunsoo` 패키지는 비공개라서, 패키지를 읽을 권한을 받은 계정의 토큰이어야 합니다.

1. GitHub에서 classic 토큰을 `read:packages` 권한만으로 만듭니다.
2. 토큰은 **내 컴퓨터의** `~/.npmrc`에만 넣습니다. 이 저장소의 `.npmrc`에는 레지스트리 주소만 있으니, 토큰을 적거나 커밋하지 마세요.

자세한 방법은 [시작하기](https://noah-eunsoo.github.io/design-source/)에 있습니다.

```bash
npm install
npm run dev
```

http://localhost:5200 에서 볼 수 있습니다.
