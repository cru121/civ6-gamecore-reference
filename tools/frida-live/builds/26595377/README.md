# Build 26595377 (current Steam build, 2026-11-19): the default

```
tools\frida-live\builds\26595377\run.bat
```
creates `symbols.json` from `data/old_to_new_offsets_26595377.tsv` on the first run and starts the daemon. Players who only want a crash report: see `../../CRASH_GUIDE.md`.

Check that the settings fit your game: `python civ.py crash` must say the symbols loaded and GameCore was found. If you play an older build, use `builds/15038592` (also valid for 15296837 and 26407122).
Status: tick and turn hooks and the crash reporter were used on this build in the running game (DX12); not every mapped address was exercised.
