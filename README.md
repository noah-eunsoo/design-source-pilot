# design-source-pilot

[design-source](https://github.com/noah-eunsoo/design-source)를 실제 서비스처럼 설치해서 써 보는 저장소입니다. 간단한 메모 화면 하나로 확인합니다.

- 컴포넌트는 `@noah-eunsoo/react-ui` 하나로 설치합니다. 디자인 토큰은 함께 설치됩니다. 컴포넌트 코드는 고치지 않습니다.
- 패키지로 해결되지 않는 아이콘만 있는 버튼은 Button을 [설치형으로 복사](https://github.com/noah-eunsoo/design-source/blob/main/docs/copy-install.md)해 `src/design-system/local/icon-button/`에 새로 만들었습니다([이유](https://github.com/noah-eunsoo/design-source/issues/7)). 원본에 들어가면 지웁니다.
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
