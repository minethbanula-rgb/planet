; Planet Windows installer. Build on any OS with: makensis build/installer.nsi
Unicode true
SetCompressor /SOLID lzma
SetCompressorDictSize 64
RequestExecutionLevel user
ManifestDPIAware true

!define APP "Planet"
!define VERSION "1.7.0"
!define PUBLISHER "Mineth Banula"
!define UNINSTKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Mineth.Planet"
!define SRC "..\dist\win-unpacked"

Name "${APP}"
OutFile "..\dist\Planet-Setup-${VERSION}.exe"
InstallDir "$LOCALAPPDATA\Programs\${APP}"
InstallDirRegKey HKCU "Software\Mineth\Planet" "InstallDir"
BrandingText "${APP} ${VERSION} Developer Preview"

VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "${APP}"
VIAddVersionKey "ProductVersion" "${VERSION}"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "FileDescription" "${APP} Setup"
VIAddVersionKey "CompanyName" "${PUBLISHER}"
VIAddVersionKey "LegalCopyright" "© 2026 ${PUBLISHER}"

!include "MUI2.nsh"
!define MUI_ICON "..\planet.ico"
!define MUI_UNICON "..\planet.ico"
!define MUI_ABORTWARNING
!define MUI_FINISHPAGE_RUN "$INSTDIR\Planet.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Open Planet"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"

Function CloseApp
  nsExec::Exec 'taskkill /IM Planet.exe /F'
  Sleep 500
FunctionEnd
Function un.CloseApp
  nsExec::Exec 'taskkill /IM Planet.exe /F'
  Sleep 500
FunctionEnd

Section "Planet" Main
  SectionIn RO
  Call CloseApp
  ; Replace the program files only. Project data lives in %APPDATA%\Mineth Planner and is never touched.
  RMDir /r "$INSTDIR\locales"
  RMDir /r "$INSTDIR\resources"
  SetOutPath "$INSTDIR"
  File /r "${SRC}\*.*"
  WriteUninstaller "$INSTDIR\Uninstall Planet.exe"

  CreateShortcut "$SMPROGRAMS\${APP}.lnk" "$INSTDIR\Planet.exe" "" "$INSTDIR\Planet.exe" 0
  CreateShortcut "$DESKTOP\${APP}.lnk" "$INSTDIR\Planet.exe" "" "$INSTDIR\Planet.exe" 0

  WriteRegStr HKCU "Software\Mineth\Planet" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayName" "${APP}"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNINSTKEY}" "Publisher" "${PUBLISHER}"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayIcon" "$INSTDIR\Planet.exe"
  WriteRegStr HKCU "${UNINSTKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTKEY}" "UninstallString" '"$INSTDIR\Uninstall Planet.exe"'
  WriteRegStr HKCU "${UNINSTKEY}" "QuietUninstallString" '"$INSTDIR\Uninstall Planet.exe" /S'
  WriteRegDWORD HKCU "${UNINSTKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINSTKEY}" "NoRepair" 1
  WriteRegDWORD HKCU "${UNINSTKEY}" "EstimatedSize" 320000
SectionEnd

Section "Uninstall"
  Call un.CloseApp
  Delete "$SMPROGRAMS\${APP}.lnk"
  Delete "$DESKTOP\${APP}.lnk"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${UNINSTKEY}"
  DeleteRegKey HKCU "Software\Mineth\Planet"
  ; Project data in %APPDATA%\Mineth Planner is kept on purpose.
SectionEnd
