Unicode True
!include "MUI2.nsh"
!include "x64.nsh"
Name "Planet Developer Preview"
OutFile "..\dist\Planet-Setup-1.9.0-x64.exe"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\Planet"
SetCompressor /SOLID lzma
SetCompressorDictSize 32
VIProductVersion "1.9.0.0"
VIAddVersionKey "ProductName" "Planet"
VIAddVersionKey "FileDescription" "Planet Developer Preview Setup"
VIAddVersionKey "FileVersion" "1.9.0"
VIAddVersionKey "CompanyName" "Mineth Banula"
VIAddVersionKey "LegalCopyright" "© 2026 Mineth Banula"
!define MUI_ICON "../planet.ico"
!define MUI_UNICON "../planet.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Planet 1.9.0$\r$\nDeveloper Preview"
!define MUI_WELCOMEPAGE_TEXT "Made by Mineth Banula.$\r$\n$\r$\nClose Planet before continuing. Existing milestones and subtasks will appear as individual tasks. Your projects stay on this computer."
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\Planet.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
!define KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Planet"
Function .onInit
 ${IfNot} ${RunningX64}
  MessageBox MB_OK "Planet requires 64-bit Windows."
  Abort
 ${EndIf}
FunctionEnd
Section
 SetOutPath "$INSTDIR"
 File /r "..\dist\win-unpacked\*"
 WriteUninstaller "$INSTDIR\Uninstall.exe"
 CreateShortcut "$DESKTOP\Planet.lnk" "$INSTDIR\Planet.exe"
 CreateShortcut "$SMPROGRAMS\Planet.lnk" "$INSTDIR\Planet.exe"
 WriteRegStr HKCU "${KEY}" "DisplayName" "Planet (Developer Preview)"
 WriteRegStr HKCU "${KEY}" "DisplayIcon" "$INSTDIR\Planet.exe"
 WriteRegStr HKCU "${KEY}" "DisplayVersion" "1.9.0"
 WriteRegStr HKCU "${KEY}" "Publisher" "Mineth Banula"
 WriteRegStr HKCU "${KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
 WriteRegDWORD HKCU "${KEY}" "NoModify" 1
 WriteRegDWORD HKCU "${KEY}" "NoRepair" 1
SectionEnd
Section "Uninstall"
 Delete "$DESKTOP\Planet.lnk"
 Delete "$SMPROGRAMS\Planet.lnk"
 !include "files.nsh"
 Delete "$INSTDIR\Uninstall.exe"
 DeleteRegKey HKCU "${KEY}"
 RMDir "$INSTDIR"
SectionEnd
