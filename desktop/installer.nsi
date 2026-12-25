; The installer for Windows. desktop/pack.mjs runs this with VERSION, FROM, OUT, KB and MB.
; Everything goes into the folder of the user, so nobody has to ask for administrator rights.
Unicode true
ManifestDPIAware true
SetCompressor /SOLID lzma
SetCompressorDictSize 64
RequestExecutionLevel user
Name "Evolve"
OutFile "${OUT}"
InstallDir "$LOCALAPPDATA\Programs\Evolve"
InstallDirRegKey HKCU "Software\Evolve" "Folder"
BrandingText "Evolve ${VERSION}"
ShowInstDetails nevershow
ShowUninstDetails nevershow

!include MUI2.nsh
!include LogicLib.nsh
!include FileFunc.nsh
!include WinVer.nsh
!include x64.nsh
!include "${FROM}/files.nsh"

!define GONE "Software\Microsoft\Windows\CurrentVersion\Uninstall\Evolve"
!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!define MUI_WELCOMEFINISHPAGE_BITMAP "side.bmp"
!define MUI_UNWELCOMEFINISHPAGE_BITMAP "side.bmp"
!define MUI_ABORTWARNING

!define MUI_WELCOMEPAGE_TITLE "Evolve ${VERSION}"
!define MUI_WELCOMEPAGE_TEXT "$(HELLO)"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\Evolve.exe"
!define MUI_FINISHPAGE_SHOWREADME ""
!define MUI_FINISHPAGE_SHOWREADME_TEXT "$(DESK)"
!define MUI_FINISHPAGE_SHOWREADME_FUNCTION desk
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
!insertmacro MUI_LANGUAGE "Italian"

LangString HELLO ${LANG_ENGLISH} "This installs Evolve on your computer. It takes ${MB} MB of space, and you need no administrator rights."
LangString HELLO ${LANG_ITALIAN} "Evolve verrà installato sul computer. Occupa ${MB} MB e non servono i diritti di amministratore."
LangString DESK ${LANG_ENGLISH} "Put a shortcut on the desktop"
LangString DESK ${LANG_ITALIAN} "Crea un collegamento sul desktop"
LangString RUNS ${LANG_ENGLISH} "Evolve is still running. Close it, then try again."
LangString RUNS ${LANG_ITALIAN} "Evolve è ancora aperto. Chiudilo, poi riprova."
LangString TOOOLD ${LANG_ENGLISH} "Evolve needs Windows 10 or 11, 64-bit."
LangString TOOOLD ${LANG_ITALIAN} "Evolve richiede Windows 10 o 11 a 64 bit."
LangString SAVES ${LANG_ENGLISH} "Delete your saved lines as well?$\n$\nIf you keep them, they are there again the next time you install Evolve."
LangString SAVES ${LANG_ITALIAN} "Vuoi eliminare anche le partite salvate?$\n$\nSe le conservi, le ritroverai la prossima volta che installi Evolve."

; A program that is running cannot be replaced.
!macro ROOM un
Function ${un}room
  again:
  IfFileExists "$INSTDIR\Evolve.exe" 0 free
  ClearErrors
  FileOpen $0 "$INSTDIR\Evolve.exe" a
  IfErrors 0 close
  MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "$(RUNS)" /SD IDCANCEL IDRETRY again
  Abort
  close:
  FileClose $0
  free:
FunctionEnd
!macroend
!insertmacro ROOM ""
!insertmacro ROOM "un."

Function .onInit
  ${IfNot} ${AtLeastWin10}
  ${OrIfNot} ${RunningX64}
    MessageBox MB_OK|MB_ICONSTOP "$(TOOOLD)" /SD IDOK
    Abort
  ${EndIf}
FunctionEnd

Function desk
  CreateShortcut "$DESKTOP\Evolve.lnk" "$INSTDIR\Evolve.exe"
FunctionEnd

Section
  Call room
  ; An older version goes first, or its files would stay behind. What was saved is kept.
  ReadRegStr $1 HKCU "Software\Evolve" "Folder"
  ${If} $1 != ""
  ${AndIf} ${FileExists} "$1\Uninstall.exe"
    ExecWait '"$1\Uninstall.exe" /S /KEEP _?=$1'
    Delete "$1\Uninstall.exe"
    RMDir "$1"
  ${EndIf}
  !insertmacro PUT
  SetOutPath "$INSTDIR"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\Evolve.lnk" "$INSTDIR\Evolve.exe"
  WriteRegStr HKCU "Software\Evolve" "Folder" "$INSTDIR"
  WriteRegStr HKCU "${GONE}" "DisplayName" "Evolve"
  WriteRegStr HKCU "${GONE}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${GONE}" "DisplayIcon" "$INSTDIR\Evolve.exe"
  WriteRegStr HKCU "${GONE}" "Publisher" "Evolve"
  WriteRegStr HKCU "${GONE}" "URLInfoAbout" "https://sixsleet.github.io/Evolve/"
  WriteRegStr HKCU "${GONE}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${GONE}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKCU "${GONE}" "QuietUninstallString" '"$INSTDIR\Uninstall.exe" /S'
  WriteRegDWORD HKCU "${GONE}" "EstimatedSize" ${KB}
  WriteRegDWORD HKCU "${GONE}" "NoModify" 1
  WriteRegDWORD HKCU "${GONE}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  Call un.room
  !insertmacro TAKE
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
  Delete "$SMPROGRAMS\Evolve.lnk"
  ; Newer versions of the game that it fetched by itself.
  RMDir /r "$APPDATA\Evolve\versions"
  DeleteRegKey HKCU "${GONE}"
  DeleteRegKey HKCU "Software\Evolve"
  ; Replaced by a newer version, the shortcut on the desktop and what was saved are still needed.
  ${GetParameters} $2
  ClearErrors
  ${GetOptions} $2 "/KEEP" $3
  IfErrors 0 done
  Delete "$DESKTOP\Evolve.lnk"
  MessageBox MB_YESNO|MB_ICONQUESTION|MB_DEFBUTTON2 "$(SAVES)" /SD IDNO IDNO done
  RMDir /r "$APPDATA\Evolve"
  done:
SectionEnd
