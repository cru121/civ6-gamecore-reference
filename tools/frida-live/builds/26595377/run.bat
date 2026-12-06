@echo off
rem Starts the Frida daemon for the CURRENT Steam build 26595377 (GameCore_XP2_FinalRelease.dll, DX11 or DX12 exe).
rem Start Civ VI, load your save and wait at the "Continue Game" screen (or be in game), THEN run this. Never attach while the game is still loading.
rem Close the game to end the daemon; never kill it while the game should live (detaching crashes the game).
cd /d "%~dp0"
if not exist symbols.json python ..\..\..\tsv_to_symbols.py ..\..\..\..\data\old_to_new_offsets_26595377.tsv symbols.json
cd ..\..
rem 0x42780 = Game::Autoplay::Manager::Update (~60x/s on the game thread, also while idle), 0x5c2d0 = Player::Processor::BeginTurn (same RVAs as in build 15038592)
python live_daemon.py --symbols builds\26595377\symbols.json --tick 0x42780 --turn 0x5c2d0
