#!/bin/bash
# Markglass 설치·업데이트 스크립트
#   curl -fsSL https://aman-soft-lab.github.io/markglass/install.sh | bash
# 최신 Markglass.dmg 를 GitHub Releases 에서 받아 /Applications 에 설치하고 Quick Look 확장을 등록한다.
set -euo pipefail

URL="https://github.com/aman-soft-lab/markglass/releases/latest/download/Markglass.dmg"
APP="Markglass.app"

if [ "$(uname -s)" != "Darwin" ]; then echo "Markglass 는 macOS 전용입니다."; exit 1; fi
if [ "$(uname -m)" != "arm64" ]; then echo "Markglass 는 Apple Silicon Mac 에서만 동작합니다."; exit 1; fi
major=$(sw_vers -productVersion | cut -d. -f1)
if [ "$major" -lt 13 ]; then echo "macOS 13 이상이 필요합니다. (지금: $(sw_vers -productVersion))"; exit 1; fi

# /Applications 에 쓸 수 없으면 ~/Applications 에
DEST="/Applications"
[ -w "$DEST" ] || { DEST="$HOME/Applications"; mkdir -p "$DEST"; }

TMP=$(mktemp -d)
MNT="$TMP/mnt"
cleanup() { hdiutil detach "$MNT" -quiet 2>/dev/null || true; rm -rf "$TMP"; }
trap cleanup EXIT

echo "→ 내려받는 중: $URL"
curl -fL --progress-bar -o "$TMP/Markglass.dmg" "$URL"

mkdir "$MNT"
hdiutil attach "$TMP/Markglass.dmg" -nobrowse -readonly -mountpoint "$MNT" -quiet

# 처음 설치거나 실행 중이던 앱을 닫았을 때만 마지막에 앱을 띄운다.
# (문서 없이 띄우면 열기 창이 뜨므로, 꺼져 있던 앱을 업데이트할 때는 띄우지 않는다)
LAUNCH=0
[ -d "$DEST/$APP" ] || LAUNCH=1
if pgrep -x Markglass >/dev/null; then
  LAUNCH=1
  echo "→ 실행 중인 Markglass 를 닫습니다"
  osascript -e 'quit app "Markglass"' 2>/dev/null || pkill -x Markglass || true
  sleep 1
fi

echo "→ 설치: $DEST/$APP"
rm -rf "${DEST:?}/$APP"
ditto "$MNT/$APP" "$DEST/$APP"
xattr -dr com.apple.quarantine "$DEST/$APP" 2>/dev/null || true

LSREGISTER=/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister
"$LSREGISTER" -f "$DEST/$APP"
pluginkit -a "$DEST/$APP/Contents/PlugIns/MarkglassQuickLook.appex" 2>/dev/null || true
pluginkit -e use -i app.markglass.Markglass.QuickLook 2>/dev/null || true
qlmanage -r >/dev/null 2>&1 || true

VERSION=$(defaults read "$DEST/$APP/Contents/Info.plist" CFBundleShortVersionString 2>/dev/null || echo "?")
echo "✓ Markglass $VERSION 설치됨: $DEST/$APP"
echo "  Finder 에서 .md 파일을 더블클릭하거나, 선택하고 스페이스바를 눌러 보세요."
if [ "$LAUNCH" = 1 ]; then open "$DEST/$APP"; fi
