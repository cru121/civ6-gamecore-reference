// uirun ADDR FILE: run a Lua file inside UI lua_State ADDR, ON THE THREAD THAT OWNS IT: executed from inside the next hksi_lua_pcall entry of that state
// (so the state is never touched from two threads). One-shot, read-only scripts only. Result is stored in state.uirun.result; `uirun result` prints it.
(function () {
  const S = state.uirun || (state.uirun = { pending: null, result: null, hooked: false });
  if (!S.hooked) {
    S.hooked = true;
    Interceptor.attach(state.hsExport('?hksi_lua_pcall@'), { onEnter: function (args) {
      const p = S.pending;
      if (!p || !args[0].equals(p.L)) return;
      S.pending = null;
      try { S.result = state.runLua(args[0], p.code); } catch (e) { S.result = { ok: false, stage: 'js', error: String(e) }; }
    } });
  }
  defcmd('uirun', 'uirun ADDR FILE | uirun result: run a Lua file inside UI lua_State ADDR from its own thread (next pcall entry)', function (a) {
    if (a[0] === 'result') return JSON.stringify(S.result);
    S.result = null;
    S.pending = { L: ptr(a[0]), code: File.readAllText(a.slice(1).join(' ')) };
    return new Promise(function (res) { let n = 0; const t = setInterval(function () {
      if (S.result || ++n > 40) { clearInterval(t); res(S.pending ? 'TIMEOUT (state did not pcall within 4 s)' : JSON.stringify(S.result)); S.pending = null; }
    }, 100); });
  });
})();
