<p align="center">
  <img src="assets/icon-128.png" width="96" height="96" alt="Markglass">
</p>

<h1 align="center">Markglass</h1>

<p align="center">
  심플하고 빠른 macOS·Windows 마크다운 뷰어<br>
  The simple, fast Markdown viewer for macOS and Windows
</p>

<p align="center">
  <a href="https://aman-soft-lab.github.io/markglass/"><strong>사이트</strong></a> ·
  <a href="https://aman-soft-lab.github.io/markglass/en/"><strong>Website (English)</strong></a> ·
  <a href="https://github.com/aman-soft-lab/markglass/releases"><strong>다운로드 / Download</strong></a>
</p>

<p align="center">
  <img src="assets/shots/hero-ko.jpg" width="800" alt="Markglass 창">
</p>

## 소개

Markglass는 읽는 데 필요한 것만 담은 macOS·Windows 마크다운 뷰어입니다.

- **빠른 네이티브 렌더러**: 1MB 문서도 0.5초 안에 열립니다.
- **표·수식·다이어그램**: 확장 문법, LaTeX 수식, Mermaid 다이어그램, 코드 강조, README에 흔한 HTML 표까지 그대로 보여 줍니다.
- **Finder·탐색기 미리보기**: Mac은 Finder에서 스페이스바(Quick Look), Windows는 탐색기의 미리보기 창(Alt+P)에서 같은 렌더러로 미리 봅니다.
- **찾기·목차·링크 미리보기**, **PDF 내보내기**, **서식 그대로 복사**, **읽던 자리 기억**

## 설치

### macOS

macOS 13 이상, Apple Silicon Mac에서 동작합니다. 화면은 한국어·영어이며 Mac의 언어 설정을 따릅니다.

**내려받아 설치**
1. [Releases](https://github.com/aman-soft-lab/markglass/releases/latest)에서 `Markglass.dmg`를 받아 엽니다.
2. Markglass를 응용 프로그램 폴더로 끌어다 놓습니다.
3. 처음 열 때 macOS가 확인되지 않은 앱이라며 열지 않으면, **시스템 설정 → 개인정보 보호 및 보안**에서 **그래도 열기**를 누르세요. Markglass는 Apple 공증을 받지 않은 앱이라 한 번 직접 허용해야 합니다.

**터미널 한 줄 설치** (업데이트도 같은 명령)
```bash
curl -fsSL https://aman-soft-lab.github.io/markglass/install.sh | bash
```
스크립트 내용은 [install.sh](install.sh)에서 볼 수 있습니다.

### Windows

Windows 10 이상, 64비트(x64)에서 동작합니다. 화면은 한국어·영어입니다.

1. [Markglass-Setup-1.0.0.exe](https://github.com/aman-soft-lab/markglass/releases/download/windows-v1.0.0/Markglass-Setup-1.0.0.exe)를 받아 실행합니다. 관리자 권한은 필요 없습니다.
2. "Windows의 PC 보호" 창이 뜨면 **추가 정보 → 실행**을 누르세요. Markglass는 코드 서명을 하지 않은 앱입니다.
3. 탐색기 미리보기는 처음에 꺼져 있습니다. Markglass 설정(`Ctrl+,`)에서 켠 뒤 탐색기에서 `Alt+P`를 누르세요.

설치하지 않고 쓰려면 [포터블 zip](https://github.com/aman-soft-lab/markglass/releases/download/windows-v1.0.0/Markglass-1.0.0-x64-portable.zip)을 풀어 `Markglass.exe`를 실행하세요. 변경 사항과 아직 안 되는 것은 [릴리스 페이지](https://github.com/aman-soft-lab/markglass/releases/tag/windows-v1.0.0)에 있습니다.

## 후원

**Markglass가 도움이 되셨나요?**

Markglass는 개인 개발자가 만들고 운영하는 무료 앱입니다.
광고도, 사용 정보 수집도 없습니다.

더 좋은 앱으로 꾸준히 발전시켜 나갈 수 있도록 작은 응원을 보내주세요.
**1,000원의 후원도 정말 큰 힘이 됩니다.**

사용해 주셔서 감사합니다.

<img src="assets/kakaopay-qr.svg" width="180" alt="카카오페이 송금 QR 코드">

휴대폰 카메라로 QR 코드를 찍거나, 휴대폰에서 [카카오페이로 응원하기](https://qr.kakaopay.com/FRxHvgv8U)를 누르세요.
후원은 선택입니다. 후원하지 않아도 모든 기능을 똑같이 쓸 수 있습니다.

## 이 저장소

이 저장소에는 소개 사이트와 설치 스크립트, 배포 파일(Releases)만 있습니다. 앱 소스 코드는 공개하지 않습니다.

---

## About

Markglass is a Markdown viewer for macOS and Windows with only what you need to read.

- **Fast native renderer**: even 1 MB files open in half a second.
- **Tables, math and diagrams**: extended syntax, LaTeX math, Mermaid diagrams, syntax highlighting and HTML tables common in READMEs.
- **Finder and File Explorer previews**: press Space in Finder (Quick Look) on a Mac, or use the File Explorer preview pane (Alt+P) on Windows, with the same renderer as the app.
- **Find, outline and link previews**, **PDF export**, **rich copy**, **remembers where you left off**

## Install

### macOS

Requires macOS 13 or later on an Apple Silicon Mac. The interface is in English and Korean, following your Mac’s language.

**Download**
1. Download `Markglass.dmg` from [Releases](https://github.com/aman-soft-lab/markglass/releases/latest) and open it.
2. Drag Markglass into your Applications folder.
3. If macOS blocks it as an unverified app the first time, go to **System Settings → Privacy & Security** and click **Open Anyway**. Markglass is not notarized by Apple, so you need to allow it once.

**One-line install** (also updates)
```bash
curl -fsSL https://aman-soft-lab.github.io/markglass/install.sh | bash
```
You can read the script first: [install.sh](install.sh).

### Windows

Requires 64-bit (x64) Windows 10 or later. The interface is in English and Korean.

1. Download and run [Markglass-Setup-1.0.0.exe](https://github.com/aman-soft-lab/markglass/releases/download/windows-v1.0.0/Markglass-Setup-1.0.0.exe). No administrator rights are needed.
2. If you see "Windows protected your PC", choose **More info → Run anyway**. Markglass is not code-signed.
3. The File Explorer preview is off at first. Turn it on in Markglass Settings (`Ctrl+,`), then press `Alt+P` in File Explorer.

To use it without installing, extract the [portable zip](https://github.com/aman-soft-lab/markglass/releases/download/windows-v1.0.0/Markglass-1.0.0-x64-portable.zip) and run `Markglass.exe`. Changes and known limitations are on the [release page](https://github.com/aman-soft-lab/markglass/releases/tag/windows-v1.0.0).

## This repository

This repository contains only the website, the install script and the release downloads. The app's source code is not public.

---

## 개인정보 / Privacy

Markglass는 사용 정보를 수집하거나 보내지 않습니다. 문서에 원격 그림 주소가 있으면 그 그림을 받기 위해 해당 서버에 접속합니다.
Markglass does not collect or send any usage data. If a document contains remote image links, it connects to those servers to load the images.

## 이용 조건 / Terms

Markglass는 현재 무료로 제공되며, 어떠한 보증 없이 "있는 그대로" 배포됩니다. 사용으로 생긴 손해에 대해 개발자는 책임지지 않습니다. 앱에 포함된 오픈소스 구성 요소의 라이선스는 [licenses.txt](licenses.txt)(macOS)와 [licenses-windows.txt](licenses-windows.txt)(Windows)에 있습니다.
Markglass is currently provided free of charge, "as is", without warranty of any kind. The developer is not liable for any damages arising from its use. Licenses of the open source components bundled in the app are in [licenses.txt](licenses.txt) (macOS) and [licenses-windows.txt](licenses-windows.txt) (Windows).

## 연락 / Contact

amansoftlab@gmail.com · © 2026 아만소프트 (amansoft)
