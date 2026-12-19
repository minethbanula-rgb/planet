Unicode True
!include "MUI2.nsh"
!include "x64.nsh"
Name "Planet Developer Preview"
OutFile "..\dist\Planet-Setup-1.9.2-x64.exe"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\Planet"
SetCompressor /SOLID lzma
SetCompressorDictSize 32
VIProductVersion "1.9.2.0"
VIAddVersionKey "ProductName" "Planet"
VIAddVersionKey "FileDescription" "Planet Developer Preview Setup"
VIAddVersionKey "FileVersion" "1.9.2"
VIAddVersionKey "CompanyName" "Mineth Banula"
VIAddVersionKey "LegalCopyright" "© 2026 Mineth Banula"
!define MUI_ICON "../planet.ico"
!define MUI_UNICON "../planet.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Planet 1.9.2$\r$\nDeveloper Preview"
!define MUI_WELCOMEPAGE_TEXT "Made by Mineth Banula.$\r$\n$\r$\nClose Planet before continuing. Existing milestones and subtasks will appear as individual tasks. Your projects stay on this computer."
!define MUI_PAGE_CUSTOMFUNCTION_SHOW ShowMode
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\Planet.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
!define KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Planet"
Function ShowMode
 IfFileExists "$INSTDIR\Planet.exe" upgrade
 IfFileExists "$APPDATA\Mineth Planner\Local Storage\leveldb\CURRENT" upgrade fresh
 upgrade:
  SendMessage $mui.WelcomePage.Title ${WM_SETTEXT} 0 "STR:Update Planet to 1.9.2"
  SendMessage $mui.WelcomePage.Text ${WM_SETTEXT} 0 "STR:Setup will update Planet for this Windows account.$\r$\n$\r$\nYour saved projects stay on this PC. On first launch Planet will back them up before converting older milestones to tasks.$\r$\n$\r$\nOpen About to restore the backup if needed."
 fresh:
FunctionEnd
!macro WaitForPlanet
 retry:
 IfFileExists "$INSTDIR\Planet.exe" 0 checkdata
 System::Call 'kernel32::CreateFileW(w "$INSTDIR\Planet.exe", i 0x40000000, i 0, p 0, i 3, i 128, p 0) p.r0'
 StrCmp $0 -1 running
 System::Call 'kernel32::CloseHandle(p r0)'
 checkdata:
 IfFileExists "$APPDATA\Mineth Planner\Local Storage\leveldb\LOCK" 0 finished
 System::Call 'kernel32::CreateFileW(w "$APPDATA\Mineth Planner\Local Storage\leveldb\LOCK", i 0x80000000, i 0, p 0, i 3, i 128, p 0) p.r0'
 StrCmp $0 -1 running
 System::Call 'kernel32::CloseHandle(p r0)'
 Goto finished
 running:
 MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "Planet or its data is in use. Close Planet and click Retry." /SD IDCANCEL IDRETRY retry
 Abort
 finished:
!macroend
Function .onInit
 ReadRegStr $0 HKCU "Software\Mineth\Planet" "InstallDir"
 StrCmp $0 "" defaultDir
 IfFileExists "$0\Planet.exe" 0 defaultDir
 StrCpy $INSTDIR "$0"
 defaultDir:
 ${IfNot} ${RunningX64}
  MessageBox MB_OK "Planet requires 64-bit Windows."
  Abort
 ${EndIf}
FunctionEnd
Section
 !insertmacro WaitForPlanet
 SetOutPath "$INSTDIR"
 File /r "..\dist\win-unpacked\*"
 Delete "$INSTDIR\Uninstall Planet.exe"
 DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Mineth.Planet"
 WriteUninstaller "$INSTDIR\Uninstall.exe"
 CreateShortcut "$DESKTOP\Planet.lnk" "$INSTDIR\Planet.exe"
 CreateShortcut "$SMPROGRAMS\Planet.lnk" "$INSTDIR\Planet.exe"
 WriteRegStr HKCU "${KEY}" "DisplayName" "Planet (Developer Preview)"
 WriteRegStr HKCU "${KEY}" "DisplayIcon" "$INSTDIR\Planet.exe"
 WriteRegStr HKCU "${KEY}" "DisplayVersion" "1.9.2"
 WriteRegStr HKCU "${KEY}" "Publisher" "Mineth Banula"
 WriteRegStr HKCU "${KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
 WriteRegDWORD HKCU "${KEY}" "NoModify" 1
 WriteRegDWORD HKCU "${KEY}" "NoRepair" 1
SectionEnd
Section "Uninstall"
 !insertmacro WaitForPlanet
 Delete "$DESKTOP\Planet.lnk"
 Delete "$SMPROGRAMS\Planet.lnk"
 !include "files.nsh"
 Delete "$INSTDIR\Uninstall.exe"
 DeleteRegKey HKCU "${KEY}"
 RMDir "$INSTDIR"
SectionEnd
