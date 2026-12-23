(function () {
  "use strict";

  var W = 960;
  var H = 540;
  var GROUND = 462;
  var TAU = Math.PI * 2;
  var TEST_MODE = /[?&]test=1/.test(location.search);

  function $(id) {
    return document.getElementById(id);
  }

  var shell = $("game-shell");
  var canvas = $("stage");
  var ctx = canvas.getContext("2d");
  var menuScreen = $("screen-menu");
  var hudVersus = $("hud-versus");
  var bossHeadbar = $("boss-headbar");
  var bossHeadFill = $("boss-head-fill");
  var bossHeadHp = $("boss-head-hp");
  var hpPlayerFill = $("hp-player-fill");
  var hpBossFill = $("hp-boss-fill");
  var roundClock = $("round-clock");
  var roundClockWrap = roundClock.parentElement;
  var koBanner = $("ko-banner");
  var fightBanner = $("fight-banner");
  var pauseOverlay = $("pause-overlay");
  var resultOverlay = $("result-overlay");
  var resultKicker = $("result-kicker");
  var resultTitle = $("result-title");
  var resultDesc = $("result-desc");
  var resultTime = $("result-time");
  var resultTotal = $("result-total");
  var moyeValue = $("moye-value");
  var moyeBox = $("moye-box");
  var liveRegion = $("live-region");

  var CFG = {
    roundSeconds: 170,
    introSeconds: 0.7,
    koResultDelay: 1.45,
    beatPunchDuration: 0.34,
    beatImpactAt: 0.125,
    beatBossScale: 0.92,
    versusBossScale: 0.83,
    player: {
      moveSpeed: 225,
      jumpSpeed: 540,
      gravity: 1420,
      maxHp: 100,
      jab: {
        kind: "jab",
        label: "公文包快拍",
        startup: 0.065,
        active: 0.1,
        recovery: 0.145,
        damage: 3,
        reach: 240,
        knockback: 12,
      },
      heavy: {
        kind: "heavy",
        label: "公文包重砸",
        startup: 0.18,
        active: 0.12,
        recovery: 0.3,
        damage: 7,
        reach: 268,
        knockback: 28,
      },
    },
    boss: {
      moveSpeed: 106,
      maxHp: 155,
      moves: {
        poke: {
          kind: "poke",
          label: "钱袋直砸",
          startup: 0.44,
          active: 0.12,
          recovery: 0.48,
          damage: 8,
          reach: 282,
          knockback: 18,
          stun: 0.2,
          maxAir: 80,
        },
        sweep: {
          kind: "sweep",
          label: "钱袋横扫",
          startup: 0.62,
          active: 0.18,
          recovery: 0.72,
          damage: 11,
          reach: 324,
          knockback: 24,
          stun: 0.25,
          maxAir: 36,
        },
        slam: {
          kind: "slam",
          label: "钱袋压顶",
          startup: 0.8,
          active: 0.14,
          recovery: 0.9,
          damage: 16,
          reach: 282,
          knockback: 36,
          stun: 0.35,
          maxAir: 60,
        },
      },
    },
  };

  var ui = {
    koVisible: false,
    bannerStage: -1,
    bossBarVisible: false,
  };

  var state = {
    screen: "menu",
    mode: null,
    paused: false,
    hasBeenFocused: false,
    time: 0,
    frame: 0,
    shake: 0,
    flash: 0,
    particles: [],
    floaters: [],
    beat: null,
    versus: null,
  };

  var keys = { left: false, right: false, block: false };

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  function easeOut(t) {
    t = clamp(t, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }
  function easeIn(t) {
    t = clamp(t, 0, 1);
    return t * t * t;
  }
  function easeInOut(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  function rand(a, b) {
    return a + Math.random() * (b - a);
  }
  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }
  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }
  function formatClock(seconds) {
    seconds = Math.max(0, Math.floor(seconds));
    return pad2(Math.floor(seconds / 3600)) + ":" + pad2(Math.floor((seconds % 3600) / 60)) + ":" + pad2(seconds % 60);
  }
  function formatRound(seconds) {
    seconds = Math.max(0, Math.ceil(seconds));
    return pad2(Math.floor(seconds / 60)) + ":" + pad2(seconds % 60);
  }
  function formatMoye(ms) {
    return formatClock(Math.floor(Math.max(0, ms) / 1000));
  }
  function announce(text) {
    liveRegion.textContent = "";
    window.setTimeout(function () {
      liveRegion.textContent = text;
    }, 20);
  }
  function show(el, visible) {
    if (!el) return;
    el.classList.toggle("hidden", !visible);
  }
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
  }
  function ellipse(c, x, y, rx, ry, fill, stroke, lineWidth) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lineWidth || 2;
      c.stroke();
    }
  }
  function poly(c, pts, fill, stroke, lw) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lw || 2;
      c.lineJoin = "round";
      c.stroke();
    }
  }
  function line(c, x1, y1, x2, y2, color, width, cap) {
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = cap || "round";
    c.stroke();
  }
  function star(c, x, y, r, fill, rotation) {
    c.save();
    c.translate(x, y);
    c.rotate(rotation || 0);
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var rad = i % 2 === 0 ? r : r * 0.43;
      var a = -Math.PI / 2 + (i * Math.PI) / 5;
      if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.restore();
  }
  function gradient(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function radial(c, x0, y0, r0, x1, y1, r1, stops) {
    var g = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }

  /* ---------------- Host bridge / 摸鱼时长 ---------------- */
  var hasHost = !!(window.chrome && window.chrome.webview);
  var hostTodayMs = 0;
  var hostRunning = false;
  var localStartMs = Date.now();
  var audioVolume = 65;
  var audioMuted = false;

  function postHost(message) {
    try {
      if (hasHost) {
        window.chrome.webview.postMessage(JSON.stringify(message));
        return true;
      }
    } catch (e) {}
    return false;
  }

  function currentMoyeMs() {
    if (hasHost) return hostTodayMs;
    return Date.now() - localStartMs;
  }

  function paintMoye() {
    var ms = currentMoyeMs();
    var text = formatMoye(ms);
    if (moyeValue.textContent !== text) moyeValue.textContent = text;
    moyeBox.setAttribute("aria-label", "摸鱼时长 " + text);
    if (!resultOverlay.classList.contains("hidden")) resultTotal.textContent = text;
  }

  function reportError(message, detail) {
    try {
      if (typeof console !== "undefined" && console.error) console.error("[暴打老板] " + message, detail || "");
    } catch (e) {}
  }

  window.addEventListener("error", function (event) {
    reportError("脚本异常", event && event.message);
  });

  if (hasHost) {
    window.chrome.webview.addEventListener("message", function (event) {
      var data = event && event.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch (e) {
          return;
        }
      }
      if (!data || typeof data !== "object") return;
      if (data.type === "gameState") {
        hostTodayMs = Math.max(0, Number(data.todayMs) || 0);
        hostRunning = data.running === true;
        paintMoye();
      } else if (data.type === "gameAudio") {
        setAudioSettings(Number(data.volume), data.muted === true);
      }
    });
  }
  window.setInterval(paintMoye, 250);

  function setAudioSettings(volume, muted) {
    var v = Number(volume);
    if (Number.isFinite(v)) audioVolume = clamp(Math.round(v), 0, 100);
    if (typeof muted === "boolean") audioMuted = muted;
    audio.setVolume(audioVolume, audioMuted);
  }

  /* ---------------- Original arcade audio, generated locally ---------------- */
  function GameAudio() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.noiseBuffer = null;
    this.music = "";
    this.timer = 0;
    this.step = 0;
    this.nextAt = 0;
    this.duckUntil = 0;
    this.duckFactor = 1;
  }

  GameAudio.prototype.ensure = function () {
    if (this.ctx) return true;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = audioMuted ? 0 : (audioVolume / 100) * 0.82;
      this.master.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.28;
      this.musicGain.connect(this.master);
      var len = Math.floor(this.ctx.sampleRate * 0.35);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      var data = this.noiseBuffer.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      return true;
    } catch (e) {
      this.ctx = null;
      return false;
    }
  };

  GameAudio.prototype.unlock = function () {
    if (!this.ensure()) return;
    try {
      if (this.ctx.state === "suspended") this.ctx.resume();
    } catch (e) {}
  };

  GameAudio.prototype.setVolume = function (volume, muted) {
    if (!this.ctx || !this.master) return;
    var target = muted ? 0.0001 : Math.max(0.0001, (volume / 100) * 0.82);
    try {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(target, this.ctx.currentTime, 0.025);
    } catch (e) {}
  };

  GameAudio.prototype.duck = function (on) {
    if (!this.ctx || !this.musicGain) return;
    try {
      var t = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(t);
      this.musicGain.gain.linearRampToValueAtTime(on ? 0.08 : 0.28, t + 0.16);
    } catch (e) {}
  };

  GameAudio.prototype.tone = function (type, freq, start, duration, volume, slideTo, destination) {
    if (!this.ctx || !this.master) return;
    try {
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(Math.max(20, freq), start);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), start + duration);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume || 0.08), start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(destination || this.master);
      osc.start(start);
      osc.stop(start + duration + 0.03);
    } catch (e) {}
  };

  GameAudio.prototype.noise = function (start, duration, volume, freq, q, type) {
    if (!this.ctx || !this.noiseBuffer || !this.master) return;
    try {
      var src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      var filter = this.ctx.createBiquadFilter();
      filter.type = type || "bandpass";
      filter.frequency.value = freq || 900;
      filter.Q.value = q || 1;
      var gain = this.ctx.createGain();
      gain.gain.setValueAtTime(Math.max(0.0002, volume || 0.1), start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      src.start(start);
      src.stop(start + Math.min(duration + 0.03, 0.34));
    } catch (e) {}
  };

  GameAudio.prototype.sfx = function (name) {
    if (!this.ctx || audioMuted) return;
    var t = this.ctx.currentTime + 0.005;
    if (name === "select") {
      this.tone("square", 520, t, 0.07, 0.07);
      this.tone("square", 760, t + 0.06, 0.1, 0.075);
    } else if (name === "jump") {
      this.tone("sine", 230, t, 0.15, 0.12, 520);
    } else if (name === "swing") {
      this.noise(t, 0.08, 0.06, 1000, 1.4, "bandpass");
      this.tone("triangle", 160, t, 0.07, 0.04, 90);
    } else if (name === "punch") {
      this.noise(t, 0.07, 0.05, 500, 1, "highpass");
      this.tone("sine", 140, t, 0.08, 0.06, 90);
    } else if (name === "hit" || name === "heavy") {
      var heavy = name === "heavy";
      this.noise(t, heavy ? 0.22 : 0.12, heavy ? 0.22 : 0.13, heavy ? 420 : 760, 0.8, "bandpass");
      this.tone("sine", heavy ? 110 : 150, t, heavy ? 0.25 : 0.13, heavy ? 0.24 : 0.14, heavy ? 42 : 70);
      this.tone("square", heavy ? 88 : 130, t, 0.06, 0.055, 55);
    } else if (name === "block") {
      this.tone("triangle", 880, t, 0.09, 0.1, 440);
      this.noise(t, 0.06, 0.055, 2200, 1.5, "bandpass");
    } else if (name === "hurt") {
      this.tone("sawtooth", 230, t, 0.18, 0.08, 90);
      this.noise(t, 0.1, 0.07, 500, 0.8, "bandpass");
    } else if (name === "telegraph") {
      this.tone("triangle", 360, t, 0.12, 0.045, 500);
    } else if (name === "fight") {
      this.tone("square", 440, t, 0.1, 0.08);
      this.tone("square", 660, t + 0.1, 0.16, 0.09);
      this.tone("square", 880, t + 0.22, 0.22, 0.08);
    } else if (name === "ko") {
      this.noise(t, 0.3, 0.25, 330, 0.7, "lowpass");
      this.tone("sawtooth", 150, t, 0.55, 0.14, 40);
      this.tone("square", 70, t + 0.15, 0.5, 0.1, 30);
    } else if (name === "soul") {
      this.tone("sine", 310, t, 0.5, 0.065, 820);
      this.tone("sine", 460, t + 0.2, 0.6, 0.045, 1120);
    } else if (name === "result") {
      this.tone("triangle", 520, t, 0.12, 0.09);
      this.tone("triangle", 660, t + 0.12, 0.12, 0.09);
      this.tone("triangle", 820, t + 0.24, 0.28, 0.09);
    }
  };

  function midi(n) {
    return 440 * Math.pow(2, (n - 69) / 12);
  }

  GameAudio.prototype.startMusic = function (kind) {
    this.stopMusic();
    if (!this.ensure()) return;
    this.music = kind;
    this.step = 0;
    this.nextAt = this.ctx.currentTime + 0.06;
    var self = this;
    this.timer = window.setInterval(function () {
      self.pumpMusic();
    }, 60);
    this.pumpMusic();
  };

  GameAudio.prototype.stopMusic = function () {
    if (this.timer) window.clearInterval(this.timer);
    this.timer = 0;
    this.music = "";
  };

  GameAudio.prototype.pumpMusic = function () {
    if (!this.ctx || !this.music) return;
    var stepDur = this.music === "beat" ? 0.158 : 0.132;
    while (this.nextAt < this.ctx.currentTime + 0.13) {
      this.scheduleMusicStep(this.step, this.nextAt, stepDur);
      this.step++;
      this.nextAt += stepDur;
    }
  };

  GameAudio.prototype.scheduleMusicStep = function (s, t, stepDur) {
    var mg = this.musicGain;
    if (this.music === "beat") {
      var bass = [40, 40, 43, 45, 47, 45, 43, 40, 40, 43, 45, 47, 50, 47, 45, 43];
      var lead = [76, 0, 79, 0, 81, 79, 0, 76, 74, 0, 76, 0, 79, 81, 0, 84];
      if (s % 2 === 0) this.tone("sawtooth", midi(bass[Math.floor(s / 2) % bass.length]), t, stepDur * 1.7, 0.1, null, mg);
      if (s % 4 === 2) this.noise(t, 0.05, 0.055, 2400, 1, "highpass");
      if (s % 8 === 4) this.noise(t, 0.09, 0.07, 240, 0.7, "bandpass");
      if (lead[s % lead.length] && s % 2 === 0) this.tone("square", midi(lead[s % lead.length]), t, stepDur * 0.85, 0.035, null, mg);
      if (s % 32 === 0) this.tone("triangle", midi(64), t, stepDur * 5, 0.032, null, mg);
    } else {
      var bass2 = [45, 45, 48, 50, 52, 50, 48, 45, 43, 43, 47, 50, 52, 50, 47, 43];
      var lead2 = [81, 84, 88, 84, 86, 83, 79, 83, 81, 84, 88, 91, 88, 86, 84, 81];
      if (s % 2 === 0) this.tone("square", midi(bass2[Math.floor(s / 2) % bass2.length]), t, stepDur * 1.45, 0.085, null, mg);
      this.tone("square", midi(lead2[s % lead2.length]), t, stepDur * 0.7, 0.032, null, mg);
      if (s % 4 === 0) this.noise(t, 0.035, 0.05, 3600, 0.8, "highpass");
      if (s % 8 === 4) this.noise(t, 0.07, 0.075, 190, 0.7, "bandpass");
      if (s % 16 === 0) this.tone("triangle", midi(69), t, stepDur * 3.2, 0.04, null, mg);
    }
  };

  var audio = new GameAudio();

  /* ---------------- Fit fixed 960x540 stage inside the WebView ---------------- */
  function fitStage() {
    var vw = window.innerWidth || W;
    var vh = window.innerHeight || H;
    var s = Math.min(vw / W, vh / H);
    if (!Number.isFinite(s) || s <= 0) s = 1;
    var x = (vw - W * s) / 2;
    var y = (vh - H * s) / 2;
    shell.style.transform = "translate(" + x + "px," + y + "px) scale(" + s + ")";
  }
  window.addEventListener("resize", fitStage);
  fitStage();

  /* ---------------- Particles and floating feedback ---------------- */
  function addSparkBurst(x, y, count, colors, speed) {
    for (var i = 0; i < count; i++) {
      var a = rand(0, TAU);
      var v = rand(0.35, 1) * (speed || 260);
      state.particles.push({
        type: i % 4 === 0 ? "star" : "spark",
        x: x,
        y: y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 40,
        gravity: 520,
        drag: 0.979,
        age: 0,
        life: rand(0.26, 0.55),
        size: rand(3, 7.5),
        color: colors[i % colors.length],
        rot: rand(0, TAU),
        vr: rand(-9, 9),
      });
    }
    if (state.particles.length > 260) state.particles.splice(0, state.particles.length - 260);
  }
  function addRing(x, y, color, maxR) {
    state.particles.push({
      type: "ring",
      x: x,
      y: y,
      age: 0,
      life: 0.28,
      maxR: maxR || 60,
      color: color || "#ffe29a",
    });
  }
  function addFloater(text, x, y, color, size, life) {
    state.floaters.push({
      text: text,
      x: x,
      y: y,
      vy: -56,
      age: 0,
      life: life || 0.72,
      color: color || "#fff0b4",
      size: size || 22,
      rot: rand(-0.08, 0.08),
    });
  }
  function addImpact(x, y, power, color) {
    addSparkBurst(x, y, power > 1 ? 20 : 12, [color || "#ffe08b", "#ff9e54", "#fff4ce", "#ff6a4f"], 190 + power * 100);
    addRing(x, y, color || "#ffe08b", 44 + power * 22);
  }
  function updateParticles(dt) {
    var i;
    for (i = state.particles.length - 1; i >= 0; i--) {
      var p = state.particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        state.particles.splice(i, 1);
        continue;
      }
      if (p.type === "ring") continue;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += (p.gravity || 0) * dt;
      p.vx *= p.drag || 1;
      p.rot += (p.vr || 0) * dt;
    }
    for (i = state.floaters.length - 1; i >= 0; i--) {
      var f = state.floaters[i];
      f.age += dt;
      if (f.age >= f.life) {
        state.floaters.splice(i, 1);
        continue;
      }
      f.y += f.vy * dt;
      f.vy *= 0.955;
    }
  }
  function drawParticles(c) {
    var i;
    c.save();
    for (i = 0; i < state.particles.length; i++) {
      var p = state.particles[i];
      var k = 1 - p.age / p.life;
      if (p.type === "ring") {
        var q = p.age / p.life;
        c.globalAlpha = (1 - q) * 0.86;
        c.strokeStyle = p.color;
        c.lineWidth = 4 * (1 - q) + 1;
        c.beginPath();
        c.arc(p.x, p.y, 8 + p.maxR * easeOut(q), 0, TAU);
        c.stroke();
      } else if (p.type === "star") {
        c.globalAlpha = Math.min(1, k * 1.5);
        star(c, p.x, p.y, p.size * (0.65 + k * 0.6), p.color, p.rot);
      } else {
        c.globalAlpha = Math.min(1, k * 1.6);
        c.save();
        c.translate(p.x, p.y);
        c.rotate(p.rot);
        c.fillStyle = p.color;
        c.fillRect(-p.size, -p.size * 0.28, p.size * 2, p.size * 0.56);
        c.restore();
      }
    }
    c.globalAlpha = 1;
    for (i = 0; i < state.floaters.length; i++) {
      var f = state.floaters[i];
      var fa = 1 - Math.pow(f.age / f.life, 2.4);
      c.save();
      c.globalAlpha = clamp(fa, 0, 1);
      c.translate(f.x, f.y);
      c.rotate(f.rot);
      c.font = "900 " + f.size + 'px "Arial Black", "Microsoft YaHei UI", sans-serif';
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.lineWidth = 5;
      c.strokeStyle = "rgba(32,10,6,.86)";
      c.strokeText(f.text, 0, 0);
      c.fillStyle = f.color;
      c.fillText(f.text, 0, 0);
      c.restore();
    }
    c.restore();
  }

  /* ---------------- Scene drawing: original 2D arcade art ---------------- */
  function drawSunburst(c, cx, cy, count, rot, color, radius) {
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    for (var i = 0; i < count; i += 2) {
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, radius || 760, (i * TAU) / count, ((i + 1) * TAU) / count);
      c.closePath();
      c.fillStyle = color;
      c.fill();
    }
    c.restore();
  }

  function drawSkylineWindow(c, x, y, w, h, t, seed) {
    c.save();
    rr(c, x, y, w, h, 14);
    c.clip();
    c.fillStyle = gradient(c, x, y, x, y + h, [
      [0, "#0b1c2a"],
      [0.55, "#16353e"],
      [1, "#5f4836"],
    ]);
    c.fillRect(x, y, w, h);
    ellipse(c, x + w * 0.72, y + h * 0.24, 30, 30, "rgba(255,242,197,.72)");
    ellipse(c, x + w * 0.72, y + h * 0.24, 55, 55, "rgba(255,227,151,.1)");
    for (var i = 0; i < 11; i++) {
      var bx = x - 8 + i * (w / 10);
      var bh = 38 + (0.5 + 0.5 * Math.sin(i * 2.37 + seed * 1.7)) * (h * 0.5);
      c.fillStyle = i % 3 === 0 ? "#07141a" : "#0b1c22";
      c.fillRect(bx, y + h - bh, w / 10 - 3, bh);
      c.fillStyle = "rgba(255,205,110,.52)";
      for (var k = 0; k < 4; k++) {
        for (var j = 0; j < 2; j++) {
          if ((i * 7 + k * 5 + j * 3 + seed) % 4 !== 0) {
            c.fillRect(bx + 6 + j * 12, y + h - bh + 8 + k * 16, 5, 6);
          }
        }
      }
    }
    var sweepX = x - 90 + ((t * 22 + seed * 80) % (w + 200));
    c.fillStyle = gradient(c, sweepX - 60, 0, sweepX + 60, 0, [
      [0, "rgba(255,228,160,0)"],
      [0.5, "rgba(255,228,160,.09)"],
      [1, "rgba(255,228,160,0)"],
    ]);
    c.fillRect(x, y, w, h);
    c.fillStyle = "rgba(2,8,10,.24)";
    for (var yy = y; yy < y + h; yy += 5) c.fillRect(x, yy, w, 1);
    c.restore();
    rr(c, x, y, w, h, 14);
    c.strokeStyle = "rgba(233,186,101,.55)";
    c.lineWidth = 3;
    c.stroke();
  }

  function drawCurtain(c, side, t) {
    var w = 62;
    var x = side === "left" ? 0 : W - w;
    var g = c.createLinearGradient(x, 0, x + w, 0);
    if (side === "left") {
      g.addColorStop(0, "#170b0b");
      g.addColorStop(0.38, "#6e1f22");
      g.addColorStop(0.7, "#3e1014");
      g.addColorStop(1, "#14090a");
    } else {
      g.addColorStop(0, "#14090a");
      g.addColorStop(0.3, "#3e1014");
      g.addColorStop(0.62, "#6e1f22");
      g.addColorStop(1, "#170b0b");
    }
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x, 58);
    c.lineTo(x + w, 58);
    c.bezierCurveTo(x + w - 14, 170, x + w - 8, 278, x + w + (side === "left" ? -2 : 2), 372);
    c.lineTo(x + w - 8, 418);
    c.lineTo(x, 418);
    c.closePath();
    c.fill();
    c.save();
    c.globalAlpha = 0.32;
    for (var i = 0; i < 4; i++) {
      var fx = x + 10 + i * 13 + Math.sin(t * 1.2 + i + (side === "left" ? 0 : 1)) * 3;
      line(c, fx, 64, fx + (side === "left" ? 10 : -9), 405, "#c55850", 3, "butt");
    }
    c.restore();
    c.strokeStyle = "#d9aa5e";
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(x - 3, 366);
    c.quadraticCurveTo(x + w / 2, 391, x + w + 4, 365);
    c.stroke();
    c.strokeStyle = "#714519";
    c.lineWidth = 1.5;
    c.stroke();
  }

  function drawArena(c, t, mode) {
    c.fillStyle = gradient(c, 0, 0, 0, H, [
      [0, "#071411"],
      [0.55, "#102a24"],
      [1, "#17120d"],
    ]);
    c.fillRect(0, 0, W, H);
    // Wall panels
    c.fillStyle = gradient(c, 0, 50, 0, 414, [
      [0, "#0a1c19"],
      [0.55, "#12332c"],
      [1, "#0a1d19"],
    ]);
    c.fillRect(0, 54, W, 360);
    c.fillStyle = "rgba(224,167,82,.08)";
    for (var p = 0; p < 6; p++) c.fillRect(58 + p * 165, 56, 2, 350);
    // Three big night-city windows
    drawSkylineWindow(c, 63, 114, 246, 232, t, 1);
    drawSkylineWindow(c, 357, 114, 246, 232, t, 2);
    drawSkylineWindow(c, 651, 114, 246, 232, t, 3);
    // Curtains
    drawCurtain(c, "left", t);
    drawCurtain(c, "right", t);
    // Brass rails and sign boards
    c.fillStyle = gradient(c, 0, 95, 0, 104, [
      [0, "#8b5b24"],
      [0.45, "#f1cc7b"],
      [1, "#704315"],
    ]);
    c.fillRect(0, 95, W, 8);
    c.fillRect(0, 392, W, 9);
    // Big shadowed wall medallions
    for (var s = 0; s < 2; s++) {
      var mx = s === 0 ? 39 : W - 39;
      ellipse(c, mx, 190, 23, 23, "rgba(12,20,15,.8)", "#bf8e46", 2.5);
      star(c, mx, 190, 15, "rgba(241,199,104,.66)");
    }
    // Floor
    c.fillStyle = gradient(c, 0, 402, 0, H, [
      [0, "#2e2218"],
      [0.38, "#513522"],
      [1, "#1c130d"],
    ]);
    c.fillRect(0, 401, W, 139);
    c.save();
    c.globalAlpha = 0.38;
    for (var i = -6; i <= 6; i++) {
      line(c, 480 + i * 36, 403, 480 + i * 148, H, "#c38b43", 1.4, "butt");
    }
    for (var yy = 412; yy < H; yy += 24) {
      line(c, 0, yy, W, yy, "rgba(240,192,112,.34)", 1, "butt");
    }
    c.restore();
    // Stage ring
    ellipse(c, 480, 464, 366, 61, "#1c0e0c");
    ellipse(c, 480, 460, 350, 55, mode === "beat" ? "#41231b" : "#17352d", "#cda55b", 5);
    ellipse(c, 480, 460, 306, 43, "rgba(0,0,0,.18)", "rgba(255,224,153,.32)", 2);
    c.save();
    c.globalAlpha = 0.19;
    star(c, 480, 460, 39, "#f7d585", t * 0.05);
    c.font = '900 40px "Arial Black", sans-serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "#f8d890";
    c.fillText("$", 480, 461);
    c.restore();
    // Spotlight beams
    c.save();
    c.globalCompositeOperation = "screen";
    var sway = Math.sin(t * 0.55) * 0.055;
    for (var k = 0; k < 2; k++) {
      var ox = k === 0 ? 130 : 830;
      var tx = (k === 0 ? 325 : 635) + Math.sin(t * 0.42 + k) * 38;
      var lg = c.createLinearGradient(ox, 44, tx, 470);
      lg.addColorStop(0, "rgba(255,225,162,.28)");
      lg.addColorStop(0.58, "rgba(255,220,153,.075)");
      lg.addColorStop(1, "rgba(255,220,153,0)");
      c.beginPath();
      c.moveTo(ox - 10, 42);
      c.lineTo(ox + 10, 42);
      c.lineTo(tx + 125, 470);
      c.lineTo(tx - 125, 470);
      c.closePath();
      c.fillStyle = lg;
      c.fill();
      c.save();
      c.translate(ox, 44);
      c.rotate(sway * (k === 0 ? 1 : -1));
      c.restore();
    }
    c.restore();
    // Warm/cool theme wash
    c.fillStyle = mode === "beat"
      ? gradient(c, 0, 0, 0, H, [[0, "rgba(74,19,12,.16)"], [0.56, "rgba(50,16,10,0)"], [1, "rgba(90,23,14,.22)"]])
      : gradient(c, 0, 0, 0, H, [[0, "rgba(6,22,18,.2)"], [0.56, "rgba(6,26,22,0)"], [1, "rgba(4,12,12,.25)"]]);
    c.fillRect(0, 0, W, H);
    // Floating dust / gold flecks
    c.save();
    c.globalCompositeOperation = "screen";
    for (var d = 0; d < 28; d++) {
      var dx = (d * 173.3 + Math.sin(t * 0.31 + d) * 55 + 960) % 960;
      var dy = 110 + ((d * 91.7 - t * (9 + (d % 4) * 3)) % 340 + 340) % 340;
      var al = 0.12 + 0.2 * (0.5 + 0.5 * Math.sin(t * 1.7 + d * 1.3));
      ellipse(c, dx, dy, (d % 3) + 1.1, (d % 3) + 1.1, "rgba(255,229,159," + al.toFixed(3) + ")");
    }
    c.restore();
    // Vignette
    c.fillStyle = radial(c, 480, 280, 250, 480, 280, 620, [
      [0, "rgba(0,0,0,0)"],
      [0.72, "rgba(0,0,0,0)"],
      [1, "rgba(0,8,6,.52)"],
    ]);
    c.fillRect(0, 0, W, H);
  }

  function drawMenuBackdrop(c, t) {
    c.fillStyle = gradient(c, 0, 0, 0, H, [
      [0, "#071512"],
      [0.5, "#12352c"],
      [1, "#080f0c"],
    ]);
    c.fillRect(0, 0, W, H);
    drawSunburst(c, 480, 279, 34, t * 0.014, "rgba(252,204,107,.045)", 880);
    drawSunburst(c, 480, 279, 18, -t * 0.01 + 0.2, "rgba(255,241,191,.025)", 810);
    // Giant medallions and dollar ornaments behind cards
    c.save();
    c.globalAlpha = 0.3;
    ellipse(c, 480, 281, 308, 308, "rgba(0,0,0,.18)", "rgba(246,201,109,.25)", 3);
    ellipse(c, 480, 281, 272, 272, "rgba(0,0,0,.12)", "rgba(246,201,109,.15)", 2);
    for (var i = 0; i < 12; i++) {
      var a = (i * TAU) / 12 + t * 0.04;
      star(c, 480 + Math.cos(a) * 383, 279 + Math.sin(a) * 228, 9, "rgba(255,221,146,.5)", a);
    }
    c.restore();
    // Silhouetted skyline at the bottom
    c.fillStyle = "rgba(2,9,8,.78)";
    c.beginPath();
    c.moveTo(0, 540);
    for (var b = 0; b < 22; b++) {
      var bx = b * 46;
      var bh = 31 + (0.5 + 0.5 * Math.sin(b * 2.48)) * 96;
      c.rect(bx, 540 - bh, 34, bh);
    }
    c.fill();
    c.fillStyle = "rgba(255,204,116,.35)";
    for (var w = 0; w < 60; w++) {
      var wx = (w * 73.7) % 940;
      var wy = 432 + ((w * 29) % 88);
      c.fillRect(wx, wy, 3, 5);
    }
    // two rim light glows at edges
    ellipse(c, 35, 270, 170, 380, radial(c, 35, 270, 0, 35, 270, 300, [
      [0, "rgba(255,178,92,.17)"],
      [1, "rgba(255,178,92,0)"],
    ]));
    ellipse(c, 925, 270, 170, 380, radial(c, 925, 270, 0, 925, 270, 300, [
      [0, "rgba(76,213,176,.13)"],
      [1, "rgba(76,213,176,0)"],
    ]));
    c.fillStyle = radial(c, 480, 280, 260, 480, 280, 640, [
      [0, "rgba(0,0,0,0)"],
      [0.7, "rgba(0,0,0,0)"],
      [1, "rgba(0,6,5,.55)"],
    ]);
    c.fillRect(0, 0, W, H);
  }

  /* ---------------- Uncle Sam — original evil tycoon boss ---------------- */
  function drawBossLeg(c, pts, stage, index) {
    c.save();
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    c.fillStyle = "#f2e5cc";
    c.fill();
    c.clip();
    for (var yy = -134; yy < 8; yy += 22) {
      c.fillStyle = (Math.floor((yy + 134) / 22) + index) % 2 === 0 ? "#b83632" : "#f2e5cc";
      c.fillRect(-100, yy, 200, 10);
    }
    c.fillStyle = "rgba(76,37,24,.15)";
    c.fillRect(index === 0 ? -84 : 4, -134, 26, 150);
    c.restore();
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length; k++) c.lineTo(pts[k][0], pts[k][1]);
    c.closePath();
    c.strokeStyle = "#35221a";
    c.lineWidth = 4;
    c.lineJoin = "round";
    c.stroke();
    if (stage >= 2) {
      var hx = index === 0 ? -47 : 42;
      poly(c, [[hx - 10, -58], [hx + 9, -51], [hx - 4, -29], [hx - 16, -39]], "#40231d", "#241511", 2);
      poly(c, [[hx - 25, -86], [hx - 3, -92], [hx - 8, -77], [hx - 25, -79]], "rgba(60,35,27,.42)");
    }
    if (stage >= 3) {
      var gx = index === 0 ? -27 : 56;
      poly(c, [[gx - 11, -16], [gx + 12, -24], [gx + 4, 2], [gx - 15, 1]], "#3a211b");
      line(c, gx - 4, -39, gx + 8, -42, "#e5c9a0", 2);
    }
  }

  function drawBossTear(c, x, y, side, big) {
    var s = big ? 1.35 : 1;
    c.save();
    c.translate(x, y);
    c.scale(side * s, s);
    c.beginPath();
    c.moveTo(-18, -10);
    c.lineTo(16, -22);
    c.lineTo(7, -10);
    c.lineTo(22, 0);
    c.lineTo(8, 8);
    c.lineTo(18, 21);
    c.lineTo(-6, 13);
    c.lineTo(-15, 23);
    c.lineTo(-22, 4);
    c.closePath();
    c.fillStyle = "#e9ddc5";
    c.fill();
    c.strokeStyle = "#4b3627";
    c.lineWidth = 2.2;
    c.lineJoin = "round";
    c.stroke();
    c.restore();
  }

  function drawTearDrop(c, x, y, r, alpha) {
    c.save();
    c.globalAlpha = alpha === undefined ? 0.92 : alpha;
    c.fillStyle = "#6ecdf6";
    c.beginPath();
    c.moveTo(x, y - r * 1.6);
    c.bezierCurveTo(x + r * 1.05, y - r * 0.1, x + r, y + r * 0.95, x, y + r);
    c.bezierCurveTo(x - r, y + r * 0.95, x - r * 1.05, y - r * 0.1, x, y - r * 1.6);
    c.fill();
    ellipse(c, x - r * 0.28, y + r * 0.15, r * 0.26, r * 0.36, "rgba(237,252,255,.75)");
    c.restore();
  }

  function drawBossFront(c, cx, footY, scale, hp, t, opts) {
    opts = opts || {};
    var frac = clamp(hp / 100, 0, 1);
    var stage = frac <= 0 ? 4 : frac > 0.75 ? 0 : frac > 0.5 ? 1 : frac > 0.25 ? 2 : 3;
    var ko = clamp(opts.ko || 0, 0, 1);
    var lean = opts.lean || 0;
    var caneAngle = opts.caneAngle === undefined ? -0.1 : opts.caneAngle;
    var caneLength = opts.caneLength || 140;
    var flash = opts.flash || 0;
    var phase = opts.phase || 0;
    var skin = "#efba97";
    var skinDark = "#cb8d6c";
    var coat = "#1e3c64";
    var coatDark = "#122742";
    var lineDark = "#33211a";
    var white = "#f7f2e5";
    c.save();
    c.translate(cx, footY);
    c.scale(scale, scale);
    ellipse(c, 0, 5, 104, 17, "rgba(0,0,0,.4)");
    if (flash > 0) c.filter = "brightness(1.55) saturate(.88)";
    c.save();
    if (ko > 0) {
      c.translate(-4 * ko, -5 * ko);
      c.rotate((-Math.PI * 0.485) * easeInOut(ko));
    } else {
      c.rotate(lean);
    }
    var bob = ko > 0 ? 0 : Math.sin(t * 2.25 + phase) * 2.3;
    c.translate(0, bob);

    // Legs, striped trousers, scuffed shoes.
    drawBossLeg(c, [[-57, -130], [-11, -130], [-27, -18], [-64, -18]], stage, 0);
    drawBossLeg(c, [[11, -130], [56, -130], [61, -18], [28, -18]], stage, 1);
    ellipse(c, -48, -8, 35, 12, "#171311", "#4b3221", 3);
    ellipse(c, 46, -8, 35, 12, "#171311", "#4b3221", 3);
    ellipse(c, -54, -11, 13, 4, "rgba(255,235,181,.36)");
    ellipse(c, 39, -11, 13, 4, "rgba(255,235,181,.36)");
    line(c, -63, -9, -22, -9, "#ca9a4d", 2.3);
    line(c, 32, -9, 70, -9, "#ca9a4d", 2.3);

    // Shirt and waistcoat.
    c.save();
    rr(c, -62, -247, 124, 137, 35);
    c.fillStyle = gradient(c, -55, -240, 55, -120, [
      [0, "#fcf4df"],
      [0.55, "#eaddc4"],
      [1, "#c8b08e"],
    ]);
    c.fill();
    c.strokeStyle = "#34241d";
    c.lineWidth = 4;
    c.stroke();
    c.restore();
    // belly shading, buttons and red tie
    ellipse(c, 7, -160, 39, 48, "rgba(120,81,54,.11)");
    for (var bi = 0; bi < 3; bi++) {
      ellipse(c, 0, -192 + bi * 24, 4.8, 4.8, "#c69644", "#5c3e1d", 1.4);
    }
    poly(c, [[-10, -238], [10, -238], [7, -202], [16, -183], [0, -193], [-16, -183], [-7, -202]], "#b52f2f", "#64201c", 2.3);
    // coat panels and lapels
    c.save();
    c.beginPath();
    c.moveTo(-61, -242);
    c.lineTo(-88, -226);
    c.lineTo(-80, -132);
    c.lineTo(stage >= 3 ? -62 : -48, stage >= 3 ? -112 : -129);
    c.lineTo(-35, -149);
    c.closePath();
    c.fillStyle = coat;
    c.fill();
    c.strokeStyle = coatDark;
    c.lineWidth = 4;
    c.stroke();
    c.beginPath();
    c.moveTo(61, -242);
    c.lineTo(88, -226);
    c.lineTo(80, -132);
    c.lineTo(stage >= 3 ? 55 : 48, stage >= 3 ? -118 : -129);
    c.lineTo(35, -149);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
    // lapels
    poly(c, [[-63, -241], [-47, -254], [-35, -223], [-52, -207], [-59, -226]], "#2d5684", coatDark, 2.5);
    poly(c, [[63, -241], [47, -254], [35, -223], [52, -207], [59, -226]], "#2d5684", coatDark, 2.5);
    line(c, -58, -232, -38, -224, "#cda85c", 2.2);
    line(c, 58, -232, 38, -224, "#cda85c", 2.2);
    // shoulder epaulettes and stars
    rr(c, -88, -246, 36, 10, 5);
    c.fillStyle = "#d0a253";
    c.fill();
    rr(c, 52, -246, 36, 10, 5);
    c.fill();
    star(c, -70, -208, 8.5, "#f5e8bf", -0.1);
    star(c, 70, -207, 8.5, "#f5e8bf", 0.16);
    if (stage >= 1) {
      poly(c, [[63, -220], [80, -216], [72, -202], [64, -207]], "#e2d3bb", "#4e3729", 1.8);
    }
    if (stage >= 2) {
      drawBossTear(c, -71, -164, 1, stage >= 3);
      drawBossTear(c, 72, -154, -1, stage >= 3);
    }
    if (stage >= 3) {
      drawBossTear(c, 66, -124, -1, true);
      drawBossTear(c, -66, -122, 1, true);
      ellipse(c, 68, -169, 9, 14, "rgba(50,30,22,.7)");
    }
    // belt and buckle
    rr(c, -52, -132, 104, 18, 6);
    c.fillStyle = "#4c2d1d";
    c.fill();
    c.strokeStyle = "#1f130e";
    c.lineWidth = 2.5;
    c.stroke();
    rr(c, -11, -135, 22, 24, 5);
    c.fillStyle = "#d6a64e";
    c.fill();
    c.strokeStyle = "#5a3a17";
    c.lineWidth = 2.5;
    c.stroke();
    star(c, 0, -123, 6, "#fff1bc");

    // Left arm holding the cane.
    line(c, -66, -221, -86, -190, coatDark, 34);
    line(c, -66, -221, -86, -190, coat, 28);
    line(c, -86, -190, -94, -156, coatDark, 30);
    line(c, -86, -190, -94, -156, coat, 24);
    ellipse(c, -94, -153, 15, 8, "#f0e5cf", "#4b3527", 2.5);
    ellipse(c, -98, -141, 13, 15, skin, lineDark, 2.8);
    if (stage >= 3) {
      poly(c, [[-104, -207], [-86, -211], [-91, -196], [-105, -199]], "#eadbc1", "#493326", 1.8);
    }

    // Cane with brass handle and dollar ornament.
    var handX = -100;
    var handY = -138;
    var tipX = handX + Math.sin(caneAngle) * caneLength;
    var tipY = handY + Math.cos(caneAngle) * caneLength;
    line(c, handX, handY, tipX, tipY, "#402712", 13);
    line(c, handX, handY, tipX, tipY, "#bd8238", 8);
    line(c, handX - 1.5, handY + 3, tipX - 1.5, tipY, "#f1cb74", 2.3);
    ellipse(c, handX, handY, 13, 13, "#dbaa4f", "#4a2e13", 3);
    ellipse(c, handX - 3, handY - 4, 5, 4, "rgba(255,244,190,.55)");
    c.save();
    c.fillStyle = "#442911";
    c.font = '900 17px Georgia, "Times New Roman", serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("$", handX, handY + 1);
    c.restore();
    ellipse(c, tipX, tipY, 6.5, 9, "#d7a84e", "#3e2713", 2);

    // Right arm: free hand resting near the coat pocket.
    line(c, 64, -220, 90, -186, coatDark, 33);
    line(c, 64, -220, 90, -186, coat, 27);
    line(c, 90, -186, 82, -151, coatDark, 29);
    line(c, 90, -186, 82, -151, coat, 23);
    ellipse(c, 82, -148, 14, 8, "#f0e5cf", "#4b3527", 2.5);
    ellipse(c, 81, -136, 13, 14, skin, lineDark, 2.8);
    if (stage >= 2) {
      drawBossTear(c, 87, -191, -1, stage >= 3);
    }

    // Hair behind the head.
    ellipse(c, -43, -287, 17, 26, "#f1ecdf", "#7e7060", 2.5);
    ellipse(c, 43, -287, 17, 26, "#f1ecdf", "#7e7060", 2.5);
    ellipse(c, -51, -270, 11, 17, skinDark, lineDark, 2.5);
    ellipse(c, 51, -270, 11, 17, skinDark, lineDark, 2.5);
    ellipse(c, -51, -270, 5, 8, "#a6644e");
    ellipse(c, 51, -270, 5, 8, "#a6644e");

    // Face.
    ellipse(c, 0, -268, 50, 59, skin, lineDark, 4.2);
    ellipse(c, 0, -282, 39, 30, "rgba(255,232,201,.24)");
    // Bruised cheeks.
    if (stage >= 1) {
      ellipse(c, -31, -250, 16, 11, "rgba(202,68,71,.32)");
      ellipse(c, 31, -250, 16, 11, "rgba(202,68,71,.32)");
    }
    if (stage >= 2) {
      ellipse(c, -32, -250, 19, 14, "rgba(115,71,108,.38)");
      ellipse(c, 32, -250, 19, 14, "rgba(115,71,108,.38)");
      ellipse(c, 26, -283, 16, 13, "rgba(91,59,103,.52)");
    }
    if (stage >= 3) {
      ellipse(c, -26, -283, 17, 14, "rgba(73,49,87,.6)");
      ellipse(c, 0, -270, 19, 21, "rgba(185,68,67,.38)");
    }

    // Eyes — half-lidded, sly, small pupils.
    var eyeY = -280;
    var eyeShift = opts.eyeLook || 0;
    if (stage < 3) {
      ellipse(c, -21, eyeY, 11.5, 7.7 + (stage >= 2 ? 1 : 0), "#fffaf1", "#3b281e", 2.4);
      ellipse(c, 21, eyeY, 11.5, 7.7, "#fffaf1", "#3b281e", 2.4);
      ellipse(c, -17 + eyeShift, eyeY + 0.5, 2.7, 3.3, "#1f1713");
      ellipse(c, 18 + eyeShift, eyeY + 0.5, 2.7, 3.3, "#1f1713");
      // sly upper eyelids
      poly(c, [[-33, eyeY - 8], [-9, eyeY - 8], [-11, eyeY - 1], [-32, eyeY - 3]], skin);
      poly(c, [[33, eyeY - 8], [9, eyeY - 8], [11, eyeY - 1], [32, eyeY - 3]], skin);
      line(c, -32, eyeY - 6, -10, eyeY - 3, "#4a3022", 2);
      line(c, 32, eyeY - 6, 10, eyeY - 3, "#4a3022", 2);
    } else {
      ellipse(c, -21, eyeY, 12, 10, "rgba(70,43,75,.7)");
      ellipse(c, 21, eyeY, 12, 10, "rgba(70,43,75,.7)");
      line(c, -30, eyeY - 1, -13, eyeY + 3, "#2b1c1a", 4);
      line(c, 30, eyeY - 1, 13, eyeY + 3, "#2b1c1a", 4);
    }
    // white bushy eyebrows, slanting inward for an evil sneer
    line(c, -37, -297, -10, -287, "#3a2920", 10);
    line(c, 37, -297, 10, -287, "#3a2920", 10);
    line(c, -36, -297, -11, -288, "#f6f0e3", 6.3);
    line(c, 36, -297, 11, -288, "#f6f0e3", 6.3);
    if (stage >= 1) {
      // swollen little bump above one eye
      ellipse(c, 31, -298, 10, 5, "rgba(199,109,93,.65)");
    }

    // Big tycoon nose, becoming red and swollen.
    var noseSw = stage > 0 ? stage * 2.8 : 0;
    ellipse(c, 0, -267 + noseSw * 0.3, 16 + noseSw, 19 + noseSw * 1.1, stage >= 2 ? "#da8772" : "#e8a085", "#5d3527", 3);
    ellipse(c, -5, -274, 5.5, 6.5, "rgba(255,232,199,.48)");
    ellipse(c, -7, -264, 4, 3, "rgba(116,47,40,.7)");
    ellipse(c, 7, -264, 4, 3, "rgba(116,47,40,.7)");

    // White handlebar moustache and pointed chin beard.
    c.save();
    c.translate(-15, -250 + (stage >= 2 ? 3 : 0));
    c.rotate(stage >= 3 ? 0.24 : 0.12);
    ellipse(c, 0, 0, 20, 8, white, "#8a7b68", 2.3);
    c.restore();
    c.save();
    c.translate(15, -250 + (stage >= 2 ? 3 : 0));
    c.rotate(stage >= 3 ? -0.24 : -0.12);
    ellipse(c, 0, 0, 20, 8, white, "#8a7b68", 2.3);
    c.restore();
    c.beginPath();
    c.moveTo(-24, -239);
    c.quadraticCurveTo(-20, -218, 0, -198);
    c.quadraticCurveTo(20, -218, 24, -239);
    c.quadraticCurveTo(0, -228, -24, -239);
    c.closePath();
    c.fillStyle = white;
    c.fill();
    c.strokeStyle = "#857766";
    c.lineWidth = 2.4;
    c.stroke();

    // Mouth: evil smirk → grimace → crying wail.
    if (stage === 0) {
      c.beginPath();
      c.moveTo(-23, -244);
      c.quadraticCurveTo(-3, -233, 25, -244);
      c.strokeStyle = "#43231c";
      c.lineWidth = 4.2;
      c.lineCap = "round";
      c.stroke();
      poly(c, [[3, -239], [13, -240], [11, -230], [4, -232]], "#fff4dc", "#4b2b22", 1.4);
    } else if (stage === 1) {
      c.beginPath();
      c.moveTo(-17, -240);
      c.quadraticCurveTo(-8, -244, 0, -238);
      c.quadraticCurveTo(10, -232, 20, -241);
      c.strokeStyle = "#43231c";
      c.lineWidth = 4;
      c.lineCap = "round";
      c.stroke();
    } else if (stage === 2) {
      ellipse(c, 1, -237, 20, 10, "#451e1c", "#31130f", 3);
      rr(c, -12, -246, 25, 6, 2);
      c.fillStyle = "#fff0d3";
      c.fill();
      c.fillStyle = "#451e1c";
      c.fillRect(3, -246, 5, 6);
    } else {
      ellipse(c, 0, -234, 19, 14, "#3e1618", "#2c0d0e", 3);
      ellipse(c, 0, -226, 11, 5, "#9b4a49");
    }

    // Flowing tears: appear at stage 2 and streak harder at stage 3.
    if (stage >= 2) {
      var tearAlpha = stage === 2 ? 0.82 : 0.96;
      for (var side = -1; side <= 1; side += 2) {
        c.save();
        c.strokeStyle = "rgba(101,196,238," + tearAlpha + ")";
        c.lineWidth = stage === 2 ? 4 : 5.5;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(side * 20, eyeY + 5);
        c.quadraticCurveTo(side * (29 + Math.sin(t * 4 + side) * 2), -251, side * 26, -237 - stage * 2);
        c.stroke();
        c.strokeStyle = "rgba(214,248,255,.75)";
        c.lineWidth = 1.4;
        c.stroke();
        c.restore();
        for (var d = 0; d < 3; d++) {
          var ph = (t * (0.65 + stage * 0.08) + d / 3 + (side > 0 ? 0.22 : 0)) % 1;
          var dy = eyeY + 10 + ph * (55 + stage * 9);
          var dx = side * (23 + Math.sin(ph * 6 + side) * 3 + ph * 5);
          drawTearDrop(c, dx, dy, 4.6 - ph * 1.4, 0.92 - ph * 0.25);
        }
      }
    }

    // Top hat with stars, red band and damage-induced tilt.
    var hatTilt = [0.03, 0.07, 0.14, 0.27, 0.31][stage] || 0;
    c.save();
    c.translate(stage * 2 - 3, -347);
    c.rotate(hatTilt);
    c.translate(0, 347);
    c.beginPath();
    c.moveTo(-40, -352);
    c.lineTo(-46, -401);
    c.quadraticCurveTo(0, -409, 44, -399);
    c.lineTo(40, -352);
    c.closePath();
    c.fillStyle = gradient(c, -42, -400, 40, -350, [
      [0, "#2d5482"],
      [0.55, "#1a3559"],
      [1, "#0c1d37"],
    ]);
    c.fill();
    c.strokeStyle = "#0e1c30";
    c.lineWidth = 4;
    c.stroke();
    rr(c, -42, -369, 84, 14, 3);
    c.fillStyle = "#b53332";
    c.fill();
    c.fillStyle = "rgba(255,229,151,.42)";
    c.fillRect(-39, -365, 78, 2);
    star(c, -20, -383, 8.5, white, -0.16);
    star(c, 20, -383, 8.5, white, 0.19);
    star(c, 0, -388, 7, white);
    ellipse(c, 0, -350, 66, 13, "#142b4c", "#0b182a", 4);
    ellipse(c, 0, -353, 64, 8, "#2c5685", null, 0);
    c.beginPath();
    c.moveTo(-66, -350);
    c.quadraticCurveTo(0, -361, 66, -350);
    c.strokeStyle = "#b53332";
    c.lineWidth = 5;
    c.stroke();
    if (stage >= 3) {
      poly(c, [[12, -399], [33, -397], [28, -381], [17, -386], [10, -376]], "#091421", "#cda458", 2);
      line(c, -24, -397, -18, -372, "#f0d994", 2);
    }
    c.restore();
    c.restore();
    c.restore();
  }

  /* ---------------- Bull-headed centaur — the player's fighter ---------------- */
  function drawLimbs(c, pts, width, color, outline) {
    var i;
    c.save();
    c.lineCap = "round";
    c.lineJoin = "round";
    if (outline) {
      c.strokeStyle = outline;
      c.lineWidth = width + 6;
      c.beginPath();
      c.moveTo(pts[0][0], pts[0][1]);
      for (i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
      c.stroke();
    }
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.stroke();
    c.restore();
  }

  function drawBullFist(c, x, y, angle, scale, color, outline) {
    c.save();
    c.translate(x, y);
    c.rotate(angle || 0);
    c.scale(scale || 1, scale || 1);
    ellipse(c, 0, 0, 17, 15, color || "#88563d", outline || "#382119", 3.5);
    ellipse(c, 1, -5, 10, 6, "rgba(255,204,150,.2)");
    line(c, -7, 1, 7, 1, "rgba(55,29,20,.5)", 2);
    line(c, -6, 5, 6, 5, "rgba(55,29,20,.35)", 1.5);
    c.restore();
  }

  function drawBullFighter(c, p, t, opts) {
    opts = opts || {};
    var ko = clamp(opts.ko || 0, 0, 1);
    var air = Math.max(0, p.air || 0);
    var atk = p.attack;
    var swing = p.moving && air < 1 ? Math.sin(t * 13) : 0;
    var dark = "#5b3223";
    var brown = "#8d4d32";
    var brownLight = "#aa6543";
    var outline = "#321b14";
    c.save();
    c.translate(p.x, GROUND);
    var shScale = 1 - Math.min(0.45, air / 360);
    ellipse(c, 2, 4, 98 * shScale, 14 * shScale, "rgba(0,0,0,.44)");
    c.translate(0, -air);
    if (ko > 0) {
      c.rotate(Math.PI * 0.49 * easeInOut(ko));
      c.translate(-15 * ko, 0);
    } else if (p.hurtT > 0) {
      c.rotate(-0.09);
    } else if (atk) {
      c.rotate(atk.kind === "heavy" ? 0.055 : 0.035);
    } else if (air > 1) {
      c.rotate(clamp(p.vy / 1800, -0.12, 0.12));
    }
    if (p.flash > 0) c.filter = "brightness(1.55) saturate(.93)";

    var farHind = [-48, -95];
    var farFore = [30, -92];
    var nearHind = [-24, -88];
    var nearFore = [50, -86];
    // Tail
    c.save();
    c.strokeStyle = outline;
    c.lineWidth = 14;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-91, -113);
    c.bezierCurveTo(-128, -133 + Math.sin(t * 3.2) * 7, -137, -102, -123, -88);
    c.stroke();
    c.strokeStyle = dark;
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(-91, -113);
    c.bezierCurveTo(-128, -133 + Math.sin(t * 3.2) * 7, -137, -102, -123, -88);
    c.stroke();
    ellipse(c, -123, -85, 10, 18, "#271914", outline, 2.5);
    c.restore();
    // Far legs
    drawLimbs(c, [farHind, [farHind[0] - swing * 12, -48], [farHind[0] + 15 - swing * 19, -7]], 20, "#693a28", outline);
    drawLimbs(c, [farFore, [farFore[0] + swing * 10, -46], [farFore[0] - 8 + swing * 15, -8]], 19, "#693a28", outline);
    ellipse(c, farHind[0] + 18 - swing * 19, -4, 14, 8, "#1a110d", outline, 2.5);
    ellipse(c, farFore[0] - 6 + swing * 15, -4, 14, 8, "#1a110d", outline, 2.5);
    // Horse barrel
    ellipse(c, -12, -104, 89, 51, outline);
    ellipse(c, -12, -104, 85, 47, gradient(c, -80, -145, 60, -60, [
      [0, "#a15c3e"],
      [0.48, "#8d4d32"],
      [1, "#633622"],
    ]));
    ellipse(c, -37, -129, 47, 16, "rgba(245,186,132,.17)");
    // Near legs
    drawLimbs(c, [nearHind, [nearHind[0] + swing * 12, -46], [nearHind[0] + 8 + swing * 19, -6]], 22, brown, outline);
    drawLimbs(c, [nearFore, [nearFore[0] - swing * 10, -44], [nearFore[0] + 5 - swing * 15, -7]], 21, brownLight, outline);
    ellipse(c, nearHind[0] + 10 + swing * 19, -4, 15, 9, "#1a110d", outline, 3);
    ellipse(c, nearFore[0] + 7 - swing * 15, -4, 15, 9, "#1a110d", outline, 3);
    ellipse(c, nearFore[0] + 5 - swing * 15, -6, 7, 3, "rgba(243,205,146,.36)");
    // Saddle blanket / champion belt
    c.save();
    c.beginPath();
    c.ellipse(-12, -104, 86, 48, 0, 0.06 * Math.PI, 0.94 * Math.PI);
    c.strokeStyle = "#41230f";
    c.lineWidth = 12;
    c.stroke();
    c.strokeStyle = "#d6a143";
    c.lineWidth = 8;
    c.stroke();
    c.strokeStyle = "rgba(255,239,180,.64)";
    c.lineWidth = 2;
    c.stroke();
    c.restore();
    ellipse(c, 25, -102, 14, 14, "#e0ad4d", "#5c3814", 3);
    star(c, 25, -102, 8, "#48270e");

    // Upright humanoid torso
    c.beginPath();
    c.moveTo(-9, -113);
    c.quadraticCurveTo(-12, -165, 3, -196);
    c.quadraticCurveTo(15, -221, 49, -207);
    c.quadraticCurveTo(66, -185, 62, -143);
    c.lineTo(53, -110);
    c.closePath();
    c.fillStyle = gradient(c, -8, -210, 65, -110, [
      [0, "#a66345"],
      [0.55, "#895137"],
      [1, "#623823"],
    ]);
    c.fill();
    c.strokeStyle = outline;
    c.lineWidth = 4;
    c.stroke();
    // chest definition
    c.save();
    c.globalAlpha = 0.24;
    line(c, 40, -195, 26, -172, "#f1b98b", 4);
    line(c, 26, -172, 47, -153, "#f1b98b", 3);
    line(c, 44, -139, 49, -124, "#2e1a13", 3);
    c.restore();
    // Golden champion harness
    line(c, 2, -188, 59, -147, "#44260f", 14);
    line(c, 2, -188, 59, -147, "#d5a244", 8.5);
    line(c, 3, -188, 60, -147, "#ffe9a4", 2);
    ellipse(c, 31, -166, 16, 16, "#2e4435", "#dcac50", 3.5);
    star(c, 31, -166, 9, "#ffe39a");
    // Shoulder guard
    ellipse(c, 47, -195, 27, 18, "#b3714f", outline, 3.5);
    ellipse(c, 47, -198, 20, 9, "rgba(255,207,155,.26)");
    // Neck
    drawLimbs(c, [[34, -199], [38, -226]], 29, "#86533a", outline);

    // Far ear, mane and horns behind the head.
    poly(c, [[21, -263], [5, -279], [21, -277]], "#6e402d", outline, 2.5);
    // sweeping dark mane
    c.save();
    c.fillStyle = "#2b1b16";
    c.beginPath();
    c.moveTo(18, -224);
    c.quadraticCurveTo(-2, -236, 9, -248);
    c.quadraticCurveTo(8, -264, 26, -272);
    c.quadraticCurveTo(29, -246, 28, -222);
    c.closePath();
    c.fill();
    c.restore();
    // horns
    c.save();
    c.fillStyle = "#eee4ca";
    c.strokeStyle = "#594a36";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(22, -267);
    c.quadraticCurveTo(1, -274, 1, -298);
    c.quadraticCurveTo(13, -284, 31, -275);
    c.closePath();
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(57, -272);
    c.quadraticCurveTo(81, -280, 86, -309);
    c.quadraticCurveTo(68, -292, 49, -282);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
    // Ears
    poly(c, [[61, -263], [80, -278], [76, -257]], "#7a4934", outline, 2.5);
    poly(c, [[64, -264], [74, -271], [72, -260]], "#bd795b");
    // Head
    ellipse(c, 43, -244, 34, 39, outline);
    ellipse(c, 43, -244, 31, 36, gradient(c, 17, -277, 72, -208, [
      [0, "#9b6246"],
      [0.56, "#805139"],
      [1, "#623a29"],
    ]));
    // Hair tuft
    poly(c, [[22, -267], [29, -285], [35, -274], [43, -287], [46, -276], [58, -283], [57, -263]], "#2c1c17");
    // Snout
    ellipse(c, 74, -226, 27, 21, outline);
    ellipse(c, 73, -226, 24, 18, gradient(c, 52, -244, 96, -208, [
      [0, "#dfb28c"],
      [0.6, "#c8926c"],
      [1, "#ab7656"],
    ]));
    ellipse(c, 85, -229, 4.5, 6.5, "#4a291d");
    ellipse(c, 76, -226, 3.5, 5, "rgba(74,41,29,.72)");
    ellipse(c, 77, -235, 12, 4, "rgba(255,231,200,.25)");
    // Gold nose ring
    c.save();
    c.strokeStyle = "#4e3618";
    c.lineWidth = 7.5;
    c.beginPath();
    c.ellipse(82, -215, 12, 12, 0, 0.08, Math.PI * 0.92);
    c.stroke();
    c.strokeStyle = "#e4b85e";
    c.lineWidth = 4.6;
    c.stroke();
    c.strokeStyle = "#fff0b0";
    c.lineWidth = 1.3;
    c.beginPath();
    c.ellipse(82, -215, 12, 12, 0, 0.15, Math.PI * 0.62);
    c.stroke();
    c.restore();
    // Angry bull eye
    ellipse(c, 60, -247, 8.6, 6.2, "#fff3d6", "#301b15", 2.5);
    ellipse(c, 63, -247, 3.1, 3.6, "#1d110d");
    line(c, 49, -258, 68, -251, "#251512", 5.5);
    ellipse(c, 59, -247, 1.2, 1.2, "#fff");

    // Arms, guard, and punch.
    var frontColor = "#9b5e43";
    var backColor = "#653b2a";
    function fist(x, y, a, color, sc) {
      drawBullFist(c, x, y, a, sc || 1, color || frontColor, outline);
    }
    if (p.blocking) {
      drawLimbs(c, [[20, -192], [47, -208], [77, -221]], 19, backColor, outline);
      fist(79, -222, -0.48, backColor, 0.95);
      drawLimbs(c, [[50, -195], [73, -183], [92, -203]], 21, frontColor, outline);
      fist(93, -204, -0.85, frontColor, 1.02);
      c.save();
      c.globalAlpha = 0.24 + 0.07 * Math.sin(t * 9);
      c.strokeStyle = "#9ce9d2";
      c.lineWidth = 6;
      c.beginPath();
      c.arc(64, -200, 57, -1.2, 0.7);
      c.stroke();
      c.restore();
    } else if (atk) {
      var st = atk.startup || 0.07;
      var ac = atk.active || 0.1;
      var rc = atk.recovery || 0.15;
      var ext;
      if (atk.t < st) ext = easeOut(atk.t / st) * 0.52;
      else if (atk.t < st + ac) ext = 1;
      else ext = 1 - easeOut((atk.t - st - ac) / rc);
      var heavy = atk.kind === "heavy";
      drawLimbs(c, [[19, -191], [41, -175], [64, -186]], 19, backColor, outline);
      fist(65, -188, 0.2, backColor, 0.94);
      var sx = 49;
      var sy = -192;
      var ex = sx + 21 + ext * (heavy ? 31 : 15);
      var ey = sy + 1 + (heavy ? 5 : 0);
      var fx = sx + 42 + ext * (heavy ? 70 : 54);
      var fy = sy + 4 + (heavy ? -1 : -2);
      if (atk.t >= st && atk.t < st + ac) {
        c.save();
        c.globalAlpha = 0.35;
        for (var l = 0; l < 3; l++) {
          line(c, fx - 76 - l * 8, fy - 11 + l * 12, fx - 26, fy - 3 + l * 6, heavy ? "#ffe28f" : "#dff8e4", heavy ? 4 : 2.5);
        }
        c.restore();
      }
      drawLimbs(c, [[sx, sy], [ex, ey], [fx, fy]], heavy ? 25 : 22, frontColor, outline);
      fist(fx, fy, heavy ? 0.02 : -0.06, frontColor, heavy ? 1.17 : 1.03);
    } else {
      drawLimbs(c, [[17, -190], [3, -164], [24, -151 + swing * 1.5]], 18, backColor, outline);
      fist(25, -151 + swing * 1.5, -0.6, backColor, 0.9);
      drawLimbs(c, [[49, -191], [74, -171], [85, -141 + swing * 2]], 21, frontColor, outline);
      fist(86, -139 + swing * 2, 0.52, frontColor, 1.04);
    }
    c.restore();
  }

  function drawSoul(c, x, y, t, progress) {
    var p = clamp(progress, 0, 1);
    if (p <= 0 || p >= 1) return;
    var alpha = Math.sin(Math.min(1, p * 1.12) * Math.PI) * 0.92;
    var yPos = y - easeOut(p) * 208 + Math.sin(t * 3.6) * 5;
    c.save();
    c.translate(x, yPos);
    c.globalAlpha = alpha;
    var grd = c.createLinearGradient(0, -70, 0, 60);
    grd.addColorStop(0, "rgba(215,254,246,.92)");
    grd.addColorStop(0.5, "rgba(118,226,208,.72)");
    grd.addColorStop(1, "rgba(57,161,155,.12)");
    c.fillStyle = grd;
    c.shadowColor = "rgba(117,239,220,.75)";
    c.shadowBlur = 24;
    c.beginPath();
    c.moveTo(-30, -33);
    c.bezierCurveTo(-46, -70, -17, -94, 4, -86);
    c.bezierCurveTo(32, -96, 52, -60, 33, -30);
    c.bezierCurveTo(52, -11, 35, 9, 28, 27);
    c.bezierCurveTo(24, 39 + Math.sin(t * 6) * 8, 5, 32, -4, 52 + Math.sin(t * 6 + 1) * 8);
    c.bezierCurveTo(-15, 30, -37, 39, -33, 16);
    c.bezierCurveTo(-53, -5, -43, -19, -30, -33);
    c.closePath();
    c.fill();
    c.shadowBlur = 0;
    ellipse(c, -13, -48, 5.5, 8, "rgba(16,64,61,.7)");
    ellipse(c, 14, -48, 5.5, 8, "rgba(16,64,61,.7)");
    line(c, -22, -58, -6, -55, "rgba(16,64,61,.56)", 2.3);
    line(c, 23, -58, 7, -55, "rgba(16,64,61,.56)", 2.3);
    c.strokeStyle = "rgba(16,64,61,.66)";
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(0, -31, 8, 0.12, Math.PI - 0.12);
    c.stroke();
    for (var i = 0; i < 4; i++) {
      var a = t * 0.8 + i * 1.6;
      ellipse(c, Math.cos(a) * (32 + i * 5), -62 - i * 12 + Math.sin(a) * 7, 3.5, 3.5, "rgba(255,224,142,.8)");
    }
    c.restore();
  }

  function drawBeatHands(c, beat, t) {
    var stage = beat.hp <= 0 ? 4 : beat.hp > 75 ? 0 : beat.hp > 50 ? 1 : beat.hp > 25 ? 2 : 3;
    var bossX = 480;
    var faceY = GROUND + 5 - 264 * CFG.beatBossScale;
    var hands = [
      {
        side: "left",
        rest: [152 + Math.sin(t * 2.7) * 5, 488],
        target: [bossX - 41 + randOffset(stage, 0), faceY + 13],
        flip: 1,
      },
      {
        side: "right",
        rest: [808 + Math.sin(t * 2.7 + 1.3) * 5, 488],
        target: [bossX + 41 + randOffset(stage, 1), faceY + 13],
        flip: -1,
      },
    ];
    for (var i = 0; i < hands.length; i++) {
      var h = hands[i];
      var p = 0;
      if (beat.punch && beat.punch.hand === h.side) {
        var tt = beat.punch.t;
        if (tt < CFG.beatImpactAt) p = easeIn(tt / CFG.beatImpactAt);
        else p = 1 - easeOut((tt - CFG.beatImpactAt) / (CFG.beatPunchDuration - CFG.beatImpactAt));
        p = clamp(p, 0, 1);
      }
      var hx = lerp(h.rest[0], h.target[0], p);
      var hy = lerp(h.rest[1], h.target[1], p) - Math.sin(p * Math.PI) * 30;
      var anchorX = h.side === "left" ? 110 : 850;
      var anchorY = 585;
      c.save();
      c.lineCap = "round";
      c.strokeStyle = "#301316";
      c.lineWidth = 64;
      c.beginPath();
      c.moveTo(anchorX, anchorY);
      c.quadraticCurveTo(lerp(anchorX, hx, 0.46), lerp(anchorY, hy, 0.48) + 44, lerp(anchorX, hx, 0.78), lerp(anchorY, hy, 0.75) + 10);
      c.stroke();
      c.strokeStyle = "#7c2f2c";
      c.lineWidth = 55;
      c.stroke();
      c.save();
      c.globalAlpha = 0.42;
      c.strokeStyle = "#c0544a";
      c.lineWidth = 20;
      c.beginPath();
      c.moveTo(lerp(anchorX, hx, 0.2) - 10, lerp(anchorY, hy, 0.25));
      c.quadraticCurveTo(lerp(anchorX, hx, 0.55) - 10, lerp(anchorY, hy, 0.53) + 20, lerp(anchorX, hx, 0.87) - 9, lerp(anchorY, hy, 0.82));
      c.stroke();
      c.restore();
      c.restore();
      c.save();
      c.translate(hx, hy);
      c.rotate(h.side === "left" ? -0.34 + p * 0.18 : 0.34 - p * 0.18);
      c.scale(h.side === "left" ? 1 : -1, 1);
      c.save();
      c.rotate(0.54);
      rr(c, -45, 37, 90, 29, 11);
      c.fillStyle = gradient(c, -40, 40, 40, 66, [[0, "#fffdf4"], [1, "#c9c1ad"]]);
      c.fill();
      c.strokeStyle = "#4d2823";
      c.lineWidth = 4;
      c.stroke();
      line(c, -40, 47, 40, 47, "#bd433e", 5, "butt");
      c.restore();
      c.shadowColor = "rgba(0,0,0,.45)";
      c.shadowBlur = 14;
      c.shadowOffsetY = 8;
      c.beginPath();
      c.moveTo(-53, 4);
      c.bezierCurveTo(-58, -30, -31, -48, 3, -46);
      c.bezierCurveTo(35, -47, 58, -28, 57, 2);
      c.bezierCurveTo(59, 28, 36, 46, 4, 46);
      c.bezierCurveTo(-28, 47, -52, 29, -53, 4);
      c.closePath();
      c.fillStyle = gradient(c, -44, -45, 50, 45, [
        [0, "#f45a4f"],
        [0.42, "#d73736"],
        [1, "#8b1e26"],
      ]);
      c.fill();
      c.shadowColor = "transparent";
      c.strokeStyle = "#4b1318";
      c.lineWidth = 4.5;
      c.stroke();
      ellipse(c, -32, 17, 25, 22, "#c93235", "#4b1318", 3.8);
      c.save();
      c.globalAlpha = 0.46;
      ellipse(c, -15, -25, 27, 10, "#ffb59e");
      c.restore();
      c.beginPath();
      c.moveTo(-3, -36);
      c.quadraticCurveTo(18, -7, 6, 31);
      c.strokeStyle = "rgba(86,15,21,.5)";
      c.lineWidth = 3;
      c.stroke();
      ellipse(c, 26, -16, 8, 5, "rgba(255,197,171,.24)");
      if (p > 0.82) {
        c.globalAlpha = (p - 0.82) / 0.18;
        star(c, 20, -12, 28 + p * 8, "rgba(255,241,178,.65)", t * 4);
      }
      c.restore();
    }
  }

  function randOffset(stage, side) {
    return Math.sin(stage * 12.7 + side * 5.5) * (stage >= 2 ? 6 : 2);
  }

  /* ---------------- 2.2.2 character art — modelled on the supplied references ---------------- */
  function drawMoneyBag(c, x, y, s, rot) {
    c.save();
    c.translate(x, y);
    c.rotate(rot || 0);
    c.scale(s || 1, s || 1);
    c.save();
    c.globalAlpha = 0.45;
    ellipse(c, 3, 5, 36, 40, "rgba(0,0,0,.55)");
    c.restore();
    // gathering of the cloth above the rope
    c.beginPath();
    c.moveTo(-14, -37);
    c.lineTo(-25, -57);
    c.lineTo(-9, -51);
    c.lineTo(-2, -66);
    c.lineTo(7, -51);
    c.lineTo(22, -59);
    c.lineTo(14, -37);
    c.closePath();
    c.fillStyle = gradient(c, -20, -62, 18, -36, [
      [0, "#d7bd7a"],
      [0.55, "#ad914d"],
      [1, "#7d652e"],
    ]);
    c.fill();
    c.strokeStyle = "#3b2b15";
    c.lineWidth = 3;
    c.lineJoin = "round";
    c.stroke();
    // bulging sack
    c.beginPath();
    c.moveTo(-12, -38);
    c.bezierCurveTo(-35, -33, -46, -13, -44, 8);
    c.bezierCurveTo(-43, 30, -23, 48, 0, 48);
    c.bezierCurveTo(24, 48, 43, 30, 44, 8);
    c.bezierCurveTo(46, -13, 35, -33, 12, -38);
    c.closePath();
    c.fillStyle = gradient(c, -35, -34, 35, 45, [
      [0, "#e2cc88"],
      [0.35, "#bfa65c"],
      [0.7, "#a08747"],
      [1, "#6e592a"],
    ]);
    c.fill();
    c.strokeStyle = "#372712";
    c.lineWidth = 3.6;
    c.stroke();
    // cloth folds
    c.save();
    c.globalAlpha = 0.36;
    c.strokeStyle = "#5d4822";
    c.lineWidth = 2.4;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-27, -26);
    c.quadraticCurveTo(-36, 6, -24, 29);
    c.moveTo(28, -25);
    c.quadraticCurveTo(36, 5, 21, 31);
    c.moveTo(-19, -8);
    c.quadraticCurveTo(-4, 3, 5, -4);
    c.moveTo(17, 19);
    c.quadraticCurveTo(3, 28, -10, 22);
    c.stroke();
    c.strokeStyle = "#fff0b5";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-31, -12);
    c.quadraticCurveTo(-36, 2, -31, 16);
    c.stroke();
    c.restore();
    // gold coins peeking over the mouth of the bag
    ellipse(c, 27, -32, 10, 6.5, "#eac765", "#5a3e17", 2);
    ellipse(c, 28, -33, 7, 4, "#ffe99c");
    ellipse(c, 38, -24, 8.5, 5.5, "#d3a94c", "#5a3e17", 2);
    line(c, 33, -33, 41, -23, "#c59337", 2);
    // rope tie
    rr(c, -19, -46, 38, 11, 5);
    c.fillStyle = gradient(c, 0, -46, 0, -35, [[0, "#dcb35b"], [1, "#896023"]]);
    c.fill();
    c.strokeStyle = "#392611";
    c.lineWidth = 2.4;
    c.stroke();
    line(c, -14, -41, 14, -41, "#f6d98a", 1.7);
    // dollar emblem
    c.save();
    c.font = '900 43px Georgia, "Times New Roman", serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineWidth = 5.5;
    c.strokeStyle = "rgba(55,37,13,.8)";
    c.strokeText("$", 0, 4);
    c.fillStyle = "#f7dc7d";
    c.fillText("$", 0, 4);
    c.restore();
    ellipse(c, -17, 22, 11, 5, "rgba(255,244,188,.22)");
    c.restore();
  }

  function drawBriefcase(c, x, y, s, rot) {
    c.save();
    c.translate(x, y);
    c.rotate(rot || 0);
    c.scale(s || 1, s || 1);
    // handle
    c.save();
    c.lineCap = "round";
    c.strokeStyle = "#2c180e";
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(-13, -27);
    c.quadraticCurveTo(-16, -47, 0, -48);
    c.quadraticCurveTo(16, -47, 13, -27);
    c.stroke();
    c.strokeStyle = "#9b6637";
    c.lineWidth = 4.5;
    c.stroke();
    c.restore();
    // leather body
    rr(c, -40, -29, 80, 56, 8);
    c.fillStyle = gradient(c, -38, -28, 35, 26, [
      [0, "#9b6438"],
      [0.5, "#7d4c28"],
      [1, "#4f2c17"],
    ]);
    c.fill();
    c.strokeStyle = "#29160d";
    c.lineWidth = 3.5;
    c.stroke();
    // top flap
    c.beginPath();
    c.moveTo(-36, -26);
    c.quadraticCurveTo(0, -31, 36, -26);
    c.lineTo(31, -2);
    c.quadraticCurveTo(0, 5, -31, -2);
    c.closePath();
    c.fillStyle = gradient(c, 0, -30, 0, 0, [[0, "#b27b46"], [1, "#82522d"]]);
    c.fill();
    c.strokeStyle = "#352012";
    c.lineWidth = 2.6;
    c.stroke();
    // stitched border
    c.save();
    c.strokeStyle = "rgba(244,202,138,.54)";
    c.lineWidth = 1.35;
    c.setLineDash([3, 3]);
    rr(c, -33, 5, 66, 17, 4);
    c.stroke();
    c.restore();
    // brass clasps
    for (var side = -1; side <= 1; side += 2) {
      rr(c, side * 22 - 6, -6, 12, 13, 2.5);
      c.fillStyle = gradient(c, 0, -6, 0, 7, [[0, "#ffe69a"], [1, "#bc862f"]]);
      c.fill();
      c.strokeStyle = "#4e3314";
      c.lineWidth = 1.8;
      c.stroke();
    }
    ellipse(c, -18, -18, 13, 3.5, "rgba(255,223,171,.28)");
    line(c, -34, 14, 34, 14, "rgba(50,27,15,.4)", 1.7);
    c.restore();
  }

  function drawStripedTrouser(c, pts, stage, dark) {
    c.save();
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    c.lineTo(pts[1][0], pts[1][1]);
    c.lineTo(pts[2][0], pts[2][1]);
    c.lineTo(pts[3][0], pts[3][1]);
    c.closePath();
    c.fillStyle = dark ? "#d8cbb5" : "#f4ead6";
    c.fill();
    c.clip();
    var top = Math.min(pts[0][1], pts[1][1]);
    var bottom = Math.max(pts[2][1], pts[3][1]);
    for (var y = top; y < bottom; y += 22) {
      c.fillStyle = dark ? "#8c2830" : "#b73337";
      c.fillRect(-80, y, 160, 10);
    }
    c.fillStyle = "rgba(54,30,24,.15)";
    c.fillRect(dark ? 6 : -62, top, 28, bottom - top);
    if (stage >= 2) {
      var cx = (pts[0][0] + pts[3][0]) / 2;
      poly(c, [[cx - 8, top + 37], [cx + 8, top + 42], [cx - 2, top + 63], [cx - 13, top + 55]], "#40231d", "#241511", 1.6);
      line(c, cx - 11, top + 32, cx + 10, top + 37, "#e2c5a0", 1.6);
    }
    c.restore();
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    c.lineTo(pts[1][0], pts[1][1]);
    c.lineTo(pts[2][0], pts[2][1]);
    c.lineTo(pts[3][0], pts[3][1]);
    c.closePath();
    c.strokeStyle = "#312019";
    c.lineWidth = 3.6;
    c.lineJoin = "round";
    c.stroke();
  }

  function drawBossBootFront(c, centerX, side, stage) {
    c.save();
    rr(c, centerX - 15, -51, 30, 40, 5);
    c.fillStyle = gradient(c, centerX - 15, -50, centerX + 15, -8, [[0, "#30251f"], [0.45, "#1e1714"], [1, "#0d0b0b"]]);
    c.fill();
    c.strokeStyle = "#0d0908";
    c.lineWidth = 3.4;
    c.stroke();
    ellipse(c, centerX + side * 9, -8, 25, 10, "#181311", "#0a0807", 3.2);
    ellipse(c, centerX + side * 9 - 5, -12, 11, 3.4, "rgba(232,198,144,.24)");
    rr(c, centerX - 17, -52, 34, 12, 4);
    c.fillStyle = "#a62b31";
    c.fill();
    c.strokeStyle = "#3c1214";
    c.lineWidth = 2.4;
    c.stroke();
    rr(c, centerX - 5, -35, 10, 9, 2);
    c.fillStyle = "#d6a94f";
    c.fill();
    c.strokeStyle = "#4c3214";
    c.lineWidth = 1.5;
    c.stroke();
    if (stage >= 2) {
      line(c, centerX - 12, -25, centerX + 6, -20, "rgba(217,180,124,.5)", 2);
      line(c, centerX - 12, -18, centerX + 4, -14, "rgba(217,180,124,.28)", 1.5);
    }
    c.restore();
  }

  function drawBossFrontV2(c, cx, footY, scale, hp, t, opts) {
    opts = opts || {};
    var frac = clamp(hp / 100, 0, 1);
    var stage = frac <= 0 ? 4 : frac > 0.75 ? 0 : frac > 0.5 ? 1 : frac > 0.25 ? 2 : 3;
    var ko = clamp(opts.ko || 0, 0, 1);
    var flash = opts.flash || 0;
    var look = opts.eyeLook || 0;
    var skin = "#e9b897";
    var skinDark = "#c98d6f";
    var cream = "#f4ead6";
    var red = "#b63236";
    var navy = "#1a3a63";
    var navyLight = "#2c5789";
    var navyDark = "#10243e";
    var gold = "#d3aa51";
    var goldLight = "#f3d787";
    var ink = "#2b1b16";
    var white = "#faf5e7";
    var boot = "#1c1613";
    c.save();
    c.translate(cx, footY);
    c.scale(scale, scale);
    ellipse(c, 0, 5, 103, 17, "rgba(0,0,0,.42)");
    if (flash > 0) c.filter = "brightness(1.55) saturate(.9)";
    c.save();
    if (ko > 0) {
      c.translate(-4 * ko, -8 * ko);
      c.rotate(-Math.PI * 0.48 * easeInOut(ko));
    }
    var bob = ko > 0 ? 0 : Math.sin(t * 2.1 + (opts.phase || 0)) * 2.2;
    c.translate(0, bob);
    // long navy coat tails behind the legs
    poly(c, [[-54, -160], [-92, -128], [-86, -76], [-68, stage >= 3 ? -36 : -51], [-53, -88], [-36, -126]], navyDark, ink, 3.5);
    poly(c, [[54, -160], [92, -128], [84, -73], [62, stage >= 3 ? -40 : -54], [52, -88], [36, -126]], navyDark, ink, 3.5);
    star(c, -71, -113, 7.5, "rgba(250,245,231,.88)");
    if (stage < 3) star(c, 70, -111, 7.5, "rgba(250,245,231,.88)");
    // striped trousers and tall boots
    drawStripedTrouser(c, [[-52, -136], [-8, -136], [-19, -43], [-52, -43]], stage, false);
    drawStripedTrouser(c, [[8, -136], [51, -136], [46, -43], [21, -43]], stage, false);
    if (stage >= 3) {
      drawBossTear(c, -30, -73, 1, false);
      drawBossTear(c, 37, -67, -1, false);
    }
    drawBossBootFront(c, -36, -1, stage);
    drawBossBootFront(c, 34, 1, stage);
    // white shirt and waist
    c.save();
    rr(c, -53, -247, 106, 123, 32);
    c.fillStyle = gradient(c, -46, -240, 47, -125, [[0, "#fffaf0"], [0.6, "#eee3cd"], [1, "#cdbca2"]]);
    c.fill();
    c.strokeStyle = ink;
    c.lineWidth = 3.8;
    c.stroke();
    c.restore();
    ellipse(c, 4, -164, 35, 42, "rgba(110,75,55,.1)");
    // gold waistcoat
    c.beginPath();
    c.moveTo(-31, -232);
    c.lineTo(31, -232);
    c.lineTo(39, -188);
    c.lineTo(24, -149);
    c.lineTo(8, -139);
    c.lineTo(-9, -139);
    c.lineTo(-25, -149);
    c.lineTo(-39, -188);
    c.closePath();
    c.fillStyle = gradient(c, -32, -228, 30, -143, [[0, "#efd486"], [0.48, "#cfa24c"], [1, "#8b642c"]]);
    c.fill();
    c.strokeStyle = "#4a3016";
    c.lineWidth = 3;
    c.stroke();
    for (var vb = 0; vb < 4; vb++) ellipse(c, 0, -211 + vb * 19, 3.8, 3.8, "#6a461d", "#f2d98e", 1);
    // pocket watch chain
    c.save();
    c.strokeStyle = "#5a3d18";
    c.lineWidth = 3.2;
    c.beginPath();
    c.moveTo(0, -187);
    c.quadraticCurveTo(-19, -159, -37, -166);
    c.stroke();
    c.strokeStyle = "#ffe394";
    c.lineWidth = 1.3;
    c.stroke();
    ellipse(c, -39, -165, 5.5, 5.5, "#f5d67d", "#573b17", 1.8);
    c.restore();
    // coat sides with white stars
    poly(c, [[-53, -248], [-84, -230], [-86, -139], [-76, stage >= 3 ? -91 : -105], [-54, -129], [-41, -158]], navy, navyDark, 3.5);
    poly(c, [[53, -248], [84, -230], [87, -139], [72, stage >= 3 ? -96 : -108], [54, -129], [41, -158]], navy, navyDark, 3.5);
    star(c, -68, -211, 8, white, -0.12);
    star(c, -68, -180, 7, white, 0.2);
    if (stage < 3) star(c, -65, -149, 6.2, white);
    star(c, 68, -213, 8, white, 0.14);
    if (stage < 3) star(c, 67, -179, 7, white, -0.18);
    if (stage >= 1) drawBossTear(c, 68, -161, -1, stage >= 3);
    if (stage >= 2) {
      drawBossTear(c, -67, -146, 1, stage >= 3);
      drawBossTear(c, 72, -127, -1, true);
      ellipse(c, 67, -190, 7, 11, "rgba(31,22,19,.65)");
    }
    if (stage >= 3) {
      drawBossTear(c, -72, -163, 1, true);
      line(c, 65, -138, 72, -119, "#eadcc3", 2.2);
      line(c, 70, -136, 75, -120, "#eadcc3", 2.2);
    }
    // lapels and red bow tie
    poly(c, [[-52, -247], [-36, -254], [-26, -224], [-40, -208], [-49, -227]], navyLight, navyDark, 2.5);
    poly(c, [[52, -247], [36, -254], [26, -224], [40, -208], [49, -227]], navyLight, navyDark, 2.5);
    line(c, -48, -237, -32, -224, goldLight, 1.8);
    line(c, 48, -237, 32, -224, goldLight, 1.8);
    // collar wings
    poly(c, [[-16, -245], [-36, -236], [-20, -222], [-3, -236]], "#fffaf0", "#4c3325", 2.2);
    poly(c, [[16, -245], [36, -236], [20, -222], [3, -236]], "#fffaf0", "#4c3325", 2.2);
    poly(c, [[-3, -232], [-25, -240], [-22, -218]], "#a72229", "#581217", 2.2);
    poly(c, [[3, -232], [25, -240], [22, -218]], "#b62a30", "#581217", 2.2);
    ellipse(c, 0, -229, 6, 8, "#8e1e25", "#4c1014", 2);
    // coat buttons
    ellipse(c, -39, -186, 4, 4, goldLight, "#4d351c", 1.5);
    ellipse(c, -36, -167, 4, 4, goldLight, "#4d351c", 1.5);
    ellipse(c, 39, -186, 4, 4, goldLight, "#4d351c", 1.5);
    // money bag held in his right hand (viewer's left)
    drawMoneyBag(c, -108, -99, 0.86, -0.08);
    // arm holding the money bag
    drawLimbs(c, [[-61, -224], [-88, -187], [-82, -151]], 24, navy, navyDark);
    star(c, -72, -207, 7.2, white, -0.15);
    ellipse(c, -83, -153, 14, 8, "#f0e1ca", "#4b3225", 2.3);
    ellipse(c, -83, -147, 12, 13, skin, ink, 2.5);
    line(c, -88, -147, -77, -143, "rgba(103,56,40,.48)", 1.7);
    // other arm with hand on the hip
    drawLimbs(c, [[61, -224], [88, -187], [58, -142]], 24, navy, navyDark);
    star(c, 69, -209, 7.2, white, 0.18);
    ellipse(c, 56, -143, 14, 8, "#f0e1ca", "#4b3225", 2.3);
    ellipse(c, 54, -137, 12, 13, skin, ink, 2.5);

    // white hair behind the ears, ears, long face
    ellipse(c, -36, -293, 16, 25, white, "#8a7b68", 2.3);
    ellipse(c, 36, -293, 16, 25, white, "#8a7b68", 2.3);
    ellipse(c, -40, -282, 10, 16, skinDark, ink, 2.5);
    ellipse(c, 40, -282, 10, 16, skinDark, ink, 2.5);
    ellipse(c, -40, -282, 4.5, 8, "#a2644e");
    ellipse(c, 40, -282, 4.5, 8, "#a2644e");
    ellipse(c, 0, -290, 38, 52, ink);
    ellipse(c, 0, -291, 35, 49, gradient(c, -29, -331, 30, -250, [[0, "#f1c9a9"], [0.58, "#e9b897"], [1, "#cb9071"]]));
    ellipse(c, -25, -278, 13, 25, "rgba(255,235,208,.18)");
    // gaunt cheek creases
    c.save();
    c.globalAlpha = 0.5;
    c.strokeStyle = "#a46751";
    c.lineWidth = 2;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-31, -273);
    c.quadraticCurveTo(-26, -262, -21, -254);
    c.moveTo(31, -273);
    c.quadraticCurveTo(26, -262, 21, -254);
    c.stroke();
    c.restore();
    // bruised / swollen stages
    if (stage >= 1) {
      ellipse(c, 27, -264, 15, 10, "rgba(199,62,68,.36)");
      ellipse(c, -28, -317, 10, 5, "rgba(198,102,93,.58)");
    }
    if (stage >= 2) {
      ellipse(c, 24, -300, 16, 13, "rgba(88,54,104,.52)");
      ellipse(c, -29, -263, 18, 12, "rgba(117,69,102,.46)");
      ellipse(c, 29, -261, 17, 12, "rgba(117,69,102,.5)");
    }
    if (stage >= 3) {
      ellipse(c, -22, -300, 16, 13, "rgba(74,47,89,.58)");
      ellipse(c, 0, -278, 18, 20, "rgba(186,68,70,.42)");
      ellipse(c, 32, -277, 12, 8, "rgba(218,98,84,.44)");
    }
    // eyes: narrowed and sly, becoming swollen / closed
    var eyeY = -303;
    if (stage < 3) {
      ellipse(c, -19, eyeY, 10.5, 6.4, "#fffaf1", "#39251c", 2.3);
      ellipse(c, 19, eyeY, 10.5, 6.4, "#fffaf1", "#39251c", 2.3);
      ellipse(c, -15 + look, eyeY + 0.3, 2.5, 3.1, "#201612");
      ellipse(c, 16 + look, eyeY + 0.3, 2.5, 3.1, "#201612");
      // sly upper eyelids
      poly(c, [[-31, eyeY - 6.6], [-8, eyeY - 6.8], [-10, eyeY - 0.6], [-30, eyeY - 2.2]], "#e9b897");
      poly(c, [[31, eyeY - 6.6], [8, eyeY - 6.8], [10, eyeY - 0.6], [30, eyeY - 2.2]], "#e9b897");
      line(c, -30, eyeY - 5, -9, eyeY - 2.2, "#4a2f22", 2);
      line(c, 30, eyeY - 5, 9, eyeY - 2.2, "#4a2f22", 2);
    } else {
      ellipse(c, -19, eyeY, 12, 10, "rgba(69,42,75,.62)");
      ellipse(c, 19, eyeY, 12, 10, "rgba(69,42,75,.62)");
      line(c, -28, eyeY - 0.5, -11, eyeY + 3, "#291a18", 3.8);
      line(c, 28, eyeY - 0.5, 11, eyeY + 3, "#291a18", 3.8);
    }
    // bushy white eyebrows angled inward
    line(c, -36, -321, -8, -309, "#3c2a21", 10);
    line(c, 36, -321, 8, -309, "#3c2a21", 10);
    line(c, -35, -321, -9, -310, white, 6.3);
    line(c, 35, -321, 9, -310, white, 6.3);
    if (stage >= 2) {
      line(c, -28, -316, -11, -312, "rgba(255,245,234,.35)", 3);
      line(c, 27, -316, 10, -312, "rgba(255,245,234,.35)", 3);
    }
    // long hooked nose
    var noseSw = stage > 1 ? (stage - 1) * 3.4 : stage * 1.5;
    c.beginPath();
    c.moveTo(-5, -310);
    c.quadraticCurveTo(-9, -290, -15 - noseSw, -273 + noseSw * 0.4);
    c.quadraticCurveTo(-13 - noseSw, -263, 0, -263);
    c.quadraticCurveTo(13 + noseSw, -263, 15 + noseSw, -273 + noseSw * 0.4);
    c.quadraticCurveTo(9, -290, 5, -310);
    c.closePath();
    c.fillStyle = stage >= 2 ? "#df917e" : "#e7a588";
    c.fill();
    c.strokeStyle = "#5d3729";
    c.lineWidth = 2.8;
    c.stroke();
    ellipse(c, -4, -279, 4.5, 6, "rgba(255,235,207,.44)");
    ellipse(c, -6 - noseSw * 0.3, -266, 3.4, 2.5, "rgba(102,44,38,.65)");
    ellipse(c, 6 + noseSw * 0.3, -266, 3.4, 2.5, "rgba(102,44,38,.65)");
    // mouth and white handlebar moustache
    if (stage === 0) {
      c.beginPath();
      c.moveTo(-18, -253);
      c.quadraticCurveTo(1, -241, 27, -254);
      c.strokeStyle = "#43231c";
      c.lineWidth = 4;
      c.lineCap = "round";
      c.stroke();
      poly(c, [[8, -250], [18, -252], [15, -242], [8, -243]], "#fff4dc", "#4b2b22", 1.3);
      line(c, -3, -247, 9, -245, "#fff4dc", 2);
    } else if (stage === 1) {
      c.beginPath();
      c.moveTo(-16, -251);
      c.quadraticCurveTo(-7, -246, 1, -251);
      c.quadraticCurveTo(9, -244, 22, -252);
      c.strokeStyle = "#43231c";
      c.lineWidth = 4;
      c.lineCap = "round";
      c.stroke();
    } else if (stage === 2) {
      ellipse(c, 2, -247, 18, 9, "#421c1b", "#321210", 2.8);
      rr(c, -10, -254, 22, 5, 1.5);
      c.fillStyle = "#fff0d3";
      c.fill();
      c.fillStyle = "#421c1b";
      c.fillRect(2, -254, 5, 5);
    } else {
      ellipse(c, 0, -245, 18, 13, "#3c1618", "#2c0d0e", 2.8);
      ellipse(c, 0, -238, 10, 4.5, "#9a4a49");
    }
    var droop = stage >= 3 ? 11 : stage >= 1 ? 4 : 0;
    c.save();
    c.lineCap = "round";
    for (var ms = -1; ms <= 1; ms += 2) {
      c.beginPath();
      c.moveTo(ms * 3, -269);
      c.bezierCurveTo(ms * 15, -266, ms * 28, -265 + droop, ms * 38, -274 + droop * 1.45);
      c.strokeStyle = "#857665";
      c.lineWidth = 10.5;
      c.stroke();
      c.strokeStyle = white;
      c.lineWidth = 6.6;
      c.stroke();
    }
    c.restore();
    // pointed chin beard
    c.beginPath();
    c.moveTo(-17, -247);
    c.quadraticCurveTo(-15, -229, 0, -204 + (stage >= 2 ? 3 : 0));
    c.quadraticCurveTo(15, -229, 17, -247);
    c.quadraticCurveTo(0, -237, -17, -247);
    c.closePath();
    c.fillStyle = white;
    c.fill();
    c.strokeStyle = "#897a67";
    c.lineWidth = 2.3;
    c.stroke();
    // tears
    if (stage >= 2) {
      var tearAlpha = stage === 2 ? 0.82 : 0.96;
      for (var side = -1; side <= 1; side += 2) {
        c.save();
        c.strokeStyle = "rgba(101,196,238," + tearAlpha + ")";
        c.lineWidth = stage === 2 ? 4 : 5.5;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(side * 19, eyeY + 5);
        c.quadraticCurveTo(side * (27 + Math.sin(t * 4 + side) * 2), -282, side * 24, -267 - stage * 2);
        c.stroke();
        c.strokeStyle = "rgba(214,248,255,.75)";
        c.lineWidth = 1.4;
        c.stroke();
        c.restore();
        for (var d = 0; d < 3; d++) {
          var ph = (t * (0.65 + stage * 0.08) + d / 3 + (side > 0 ? 0.22 : 0)) % 1;
          var dy = eyeY + 10 + ph * (55 + stage * 9);
          var dx = side * (22 + Math.sin(ph * 6 + side) * 3 + ph * 5);
          drawTearDrop(c, dx, dy, 4.6 - ph * 1.4, 0.92 - ph * 0.25);
        }
      }
    }
    // striped stovepipe hat with starry blue band
    var hatTilt = [0.025, 0.065, 0.14, 0.27, 0.3][stage] || 0;
    c.save();
    c.translate(stage * 1.5 - 2, -338);
    c.rotate(hatTilt);
    c.translate(0, 338);
    c.save();
    c.beginPath();
    c.moveTo(-39, -342);
    c.lineTo(-44, -400);
    c.quadraticCurveTo(0, -409, 43, -398);
    c.lineTo(39, -342);
    c.closePath();
    c.fillStyle = "#f3ead8";
    c.fill();
    c.clip();
    for (var hx = -66; hx < 66; hx += 24) {
      c.fillStyle = "#b33438";
      c.beginPath();
      c.moveTo(hx, -412);
      c.lineTo(hx + 11, -412);
      c.lineTo(hx + 15, -338);
      c.lineTo(hx + 4, -338);
      c.closePath();
      c.fill();
    }
    c.fillStyle = "rgba(52,30,24,.15)";
    c.fillRect(22, -408, 35, 80);
    rr(c, -46, -370, 92, 17, 3);
    c.fillStyle = "#17395f";
    c.fill();
    c.restore();
    c.beginPath();
    c.moveTo(-39, -342);
    c.lineTo(-44, -400);
    c.quadraticCurveTo(0, -409, 43, -398);
    c.lineTo(39, -342);
    c.closePath();
    c.strokeStyle = "#2c1d17";
    c.lineWidth = 4;
    c.lineJoin = "round";
    c.stroke();
    line(c, -35, -371, 34, -371, "#e9c575", 2);
    star(c, -22, -361, 7.4, white, -0.15);
    star(c, 0, -362, 7.8, white);
    star(c, 22, -361, 7.4, white, 0.15);
    ellipse(c, 0, -342, 66, 11, "#f0e6d1", "#2c1d17", 3.8);
    c.save();
    c.beginPath();
    c.ellipse(0, -342, 66, 11, 0, Math.PI, TAU);
    c.strokeStyle = "#9c2930";
    c.lineWidth = 4;
    c.stroke();
    c.restore();
    if (stage >= 3) {
      poly(c, [[10, -399], [31, -397], [25, -382], [16, -387], [8, -379]], "#111a25", "#d6ad5e", 2);
      line(c, 20, -405, 27, -387, "#7b1f26", 2.5);
    } else if (stage === 2) {
      line(c, 17, -398, 24, -386, "#6a4c34", 2.5);
      line(c, 24, -386, 17, -375, "#6a4c34", 2.5);
    }
    c.restore();
    c.restore();
    c.restore();
  }

  function lerpBagPose(a, b, k) {
    return {
      x: lerp(a.x, b.x, k),
      y: lerp(a.y, b.y, k),
      rot: lerp(a.rot, b.rot, k),
      s: lerp(a.s, b.s, k),
    };
  }

  // All coordinates are local to the Boss's feet while he faces left.
  function getBossBagPose(b, t) {
    var rest = { x: -87, y: -126, rot: -0.12, s: 0.94 };
    if (b.state === "hurt") return { x: -82, y: -112, rot: 0.12, s: 0.94 };
    if (b.state === "block") return { x: -85, y: -203, rot: 0.04, s: 0.97 };
    if (b.state === "attack" && b.attack) {
      var at = b.attack;
      var tt = at.t;
      var st = at.startup;
      var ac = at.active;
      var rc = at.recovery;
      var wind;
      var hit;
      if (at.kind === "poke") {
        wind = { x: -50, y: -256, rot: 0.44, s: 0.97 };
        hit = { x: -148, y: -190, rot: -0.56, s: 1.04 };
      } else if (at.kind === "sweep") {
        wind = { x: -46, y: -302, rot: 0.2, s: 0.98 };
        hit = { x: -132, y: -82, rot: -0.68, s: 1.04 };
      } else {
        wind = { x: -38, y: -339, rot: 0.12, s: 0.98 };
        hit = { x: -122, y: -27, rot: 0.1, s: 1.06 };
      }
      if (tt < st) return lerpBagPose(rest, wind, easeOut(tt / st));
      if (tt < st + ac) {
        return lerpBagPose(wind, hit, easeOut(clamp((tt - st) / Math.min(ac, 0.13), 0, 1)));
      }
      return lerpBagPose(hit, rest, easeInOut(clamp((tt - st - ac) / rc, 0, 1)));
    }
    return {
      x: rest.x + Math.sin(t * 2.1) * 2,
      y: rest.y + Math.sin(t * 2.1 + 0.5) * 2.6,
      rot: rest.rot + Math.sin(t * 1.8) * 0.025,
      s: rest.s,
    };
  }

  function drawBossProfileBoot(c, x, back) {
    c.save();
    c.beginPath();
    c.moveTo(x - 12, -52);
    c.lineTo(x + 15, -52);
    c.lineTo(x + 20, -17);
    c.lineTo(x + 16, 1);
    c.lineTo(x - 6, 3);
    c.lineTo(x - 35, -1);
    c.quadraticCurveTo(x - 42, -9, x - 24, -16);
    c.lineTo(x - 12, -21);
    c.closePath();
    c.fillStyle = gradient(c, x - 28, -52, x + 20, 2, back
      ? [[0, "#2b211c"], [1, "#0b0909"]]
      : [[0, "#34271f"], [0.45, "#1d1612"], [1, "#0b0909"]]);
    c.fill();
    c.strokeStyle = "#090707";
    c.lineWidth = 3.2;
    c.stroke();
    ellipse(c, x - 18, -8, 16, 4, "rgba(228,191,135,.2)");
    rr(c, x - 14, -53, 32, 12, 3.5);
    c.fillStyle = back ? "#842329" : "#a92c32";
    c.fill();
    c.strokeStyle = "#371216";
    c.lineWidth = 2.2;
    c.stroke();
    ellipse(c, x + 3, -34, 4.5, 5.2, "#d3a64d", "#4d3215", 1.4);
    if (!back) {
      line(c, x - 25, -26, x + 5, -22, "rgba(230,194,139,.45)", 1.8);
      line(c, x - 29, -17, x + 2, -13, "rgba(230,194,139,.26)", 1.4);
    }
    c.restore();
  }

  // Side-profile Boss: always faces the player (to the left). His money bag
  // doubles as the weapon; the pose is shared with telegraph and hit logic art.
  function drawBossProfile(c, b, t, ko) {
    var hpPct = (b.hp / b.maxHp) * 100;
    var frac = clamp(hpPct / 100, 0, 1);
    var stage = frac <= 0 ? 4 : frac > 0.75 ? 0 : frac > 0.5 ? 1 : frac > 0.25 ? 2 : 3;
    var flash = b.flash || 0;
    var white = "#faf5e7";
    var navy = "#1a3a63";
    var navyLight = "#2c5789";
    var navyDark = "#10243e";
    var gold = "#d3aa51";
    var ink = "#2b1b16";
    var skin = "#e9b897";
    var skinDark = "#c98d6f";
    c.save();
    c.translate(b.x, GROUND);
    c.scale(CFG.versusBossScale, CFG.versusBossScale);
    ellipse(c, 0, 5, 95, 16, "rgba(0,0,0,.4)");
    if (flash > 0) c.filter = "brightness(1.55) saturate(.9)";
    c.save();
    if (ko > 0) {
      c.translate(8 * ko, -5 * ko);
      c.rotate(Math.PI * 0.48 * easeInOut(ko));
    } else {
      c.rotate(bossLean(b));
    }
    var bob = ko > 0 ? 0 : Math.sin(t * 2.2) * 2.2;
    c.translate(0, bob);
    // long starry tailcoat streaming behind him
    c.beginPath();
    c.moveTo(20, -235);
    c.quadraticCurveTo(55, -224, 70, -168);
    c.quadraticCurveTo(82, -128, 87, -80);
    c.quadraticCurveTo(76, -92, 63, -118);
    c.lineTo(54, -142);
    c.lineTo(34, -151);
    c.closePath();
    c.fillStyle = gradient(c, 12, -230, 83, -86, [[0, "#21466f"], [0.55, navy], [1, "#0c1b30"]]);
    c.fill();
    c.strokeStyle = navyDark;
    c.lineWidth = 3.6;
    c.lineJoin = "round";
    c.stroke();
    star(c, 62, -180, 8, white, 0.1);
    star(c, 73, -143, 7, "rgba(250,245,231,.86)", -0.14);
    if (stage < 3) star(c, 55, -117, 6, "rgba(250,245,231,.8)");
    // far leg, front leg, tall boots
    drawStripedTrouser(c, [[4, -135], [31, -135], [31, -49], [14, -49]], stage, true);
    drawBossProfileBoot(c, 23, true);
    drawStripedTrouser(c, [[-31, -136], [-4, -136], [-20, -48], [-44, -48]], stage, false);
    if (stage >= 2) drawBossTear(c, -31, -86, 1, stage >= 3);
    drawBossProfileBoot(c, -32, false);
    // shirt torso leaning forward
    c.beginPath();
    c.moveTo(-25, -125);
    c.quadraticCurveTo(-37, -173, -24, -207);
    c.quadraticCurveTo(-17, -232, 0, -239);
    c.quadraticCurveTo(25, -243, 37, -224);
    c.lineTo(34, -143);
    c.quadraticCurveTo(13, -124, -25, -125);
    c.closePath();
    c.fillStyle = gradient(c, -26, -236, 38, -125, [[0, "#fffaf0"], [0.55, "#efe4cf"], [1, "#c6b69e"]]);
    c.fill();
    c.strokeStyle = ink;
    c.lineWidth = 3.8;
    c.stroke();
    // gold waistcoat front
    c.beginPath();
    c.moveTo(-22, -232);
    c.lineTo(-1, -224);
    c.lineTo(18, -188);
    c.lineTo(12, -147);
    c.lineTo(-11, -129);
    c.quadraticCurveTo(-32, -158, -31, -193);
    c.closePath();
    c.fillStyle = gradient(c, -30, -230, 20, -131, [[0, "#efd486"], [0.5, "#cda14c"], [1, "#8b642c"]]);
    c.fill();
    c.strokeStyle = "#4a3016";
    c.lineWidth = 3;
    c.stroke();
    for (var bv = 0; bv < 4; bv++) ellipse(c, -9, -205 + bv * 18, 3.6, 3.6, "#6a461d", "#f2d98e", 1);
    c.save();
    c.strokeStyle = "#5a3d18";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-3, -183);
    c.quadraticCurveTo(-15, -161, -26, -166);
    c.stroke();
    c.strokeStyle = "#ffe394";
    c.lineWidth = 1.25;
    c.stroke();
    ellipse(c, -27, -164, 5.2, 5.2, "#f5d67d", "#573b17", 1.8);
    c.restore();
    // back coat panel
    poly(c, [[15, -239], [40, -232], [44, -172], [49, -129], [32, -141], [20, -166]], navy, navyDark, 3.2);
    star(c, 31, -205, 7, white, 0.08);
    if (stage < 3) star(c, 36, -175, 6, white, -0.12);
    if (stage >= 2) drawBossTear(c, 36, -160, -1, stage >= 3);
    // white collar, red bow tie, blue lapel
    poly(c, [[-21, -240], [-3, -246], [9, -230], [-11, -222]], "#fffaf0", "#4b3225", 2.2);
    poly(c, [[-7, -238], [-23, -233], [1, -219]], "#a72229", "#581217", 2);
    poly(c, [[6, -237], [24, -229], [8, -217]], "#b62a30", "#581217", 2);
    ellipse(c, 0, -233, 5, 6, "#8e1e25", "#4c1014", 1.8);
    poly(c, [[-20, -243], [-44, -229], [-41, -204], [-25, -181], [-18, -211]], navyLight, navyDark, 2.8);
    line(c, -39, -224, -26, -188, "#f0d589", 1.8);
    ellipse(c, -30, -198, 3.5, 3.5, gold, "#4d351c", 1.4);
    // far arm resting on the hip
    drawLimbs(c, [[30, -224], [51, -188], [21, -148]], 21, navy, navyDark);
    ellipse(c, 21, -143, 7, 10, "#f0e1ca", "#4b3225", 2);
    // white hair behind the profile face
    ellipse(c, 7, -318, 19, 28, white, "#8a7b68", 2.3);
    ellipse(c, 9, -291, 13, 23, white, "#8a7b68", 2.2);
    ellipse(c, 4, -263, 9, 18, white, "#8a7b68", 2);
    // pointed ear
    ellipse(c, 0, -291, 9, 14, skinDark, ink, 2.4);
    ellipse(c, 0, -291, 4, 8, "#a2644e");
    // side-profile face — the nose and gaze point directly at 都市牛马
    c.beginPath();
    c.moveTo(-8, -347);
    c.bezierCurveTo(-28, -344, -39, -331, -41, -315);
    c.bezierCurveTo(-48, -308, -52, -301, -57, -294);
    c.bezierCurveTo(-72, -287, -78, -280, -76, -272);
    c.bezierCurveTo(-74, -264, -61, -263, -53, -268);
    c.bezierCurveTo(-57, -260, -55, -255, -48, -252);
    c.bezierCurveTo(-50, -245, -45, -239, -35, -236);
    c.bezierCurveTo(-18, -232, 2, -245, 8, -266);
    c.lineTo(12, -320);
    c.bezierCurveTo(11, -339, 4, -348, -8, -347);
    c.closePath();
    c.fillStyle = gradient(c, -54, -330, 12, -242, [[0, "#f1c9a9"], [0.55, "#e9b897"], [1, "#cb9071"]]);
    c.fill();
    c.strokeStyle = ink;
    c.lineWidth = 4;
    c.lineJoin = "round";
    c.stroke();
    if (stage >= 1) ellipse(c, -28, -262, 15, 10, "rgba(199,62,68,.35)");
    if (stage >= 2) {
      ellipse(c, -34, -302, 15, 12, "rgba(88,54,104,.52)");
      ellipse(c, -29, -260, 17, 12, "rgba(117,69,102,.45)");
      ellipse(c, -65, -278, 10, 11, "rgba(183,68,69,.35)");
    }
    // eye (slanted white and tiny pupil, looking left toward the opponent)
    if (stage < 3) {
      c.save();
      c.translate(-36, -303);
      c.rotate(0.055);
      ellipse(c, 0, 0, 9.6, 5.6, "#fffaf1", "#38241c", 2.2);
      ellipse(c, -4.1, -0.2, 2.5, 2.9, "#201612");
      c.restore();
      poly(c, [[-47, -308], [-28, -307], [-30, -300], [-46, -302]], "#e9b897");
      line(c, -47, -305, -29, -301, "#4a2f22", 2.1);
    } else {
      ellipse(c, -36, -302, 12, 9, "rgba(69,42,75,.62)");
      line(c, -45, -303, -28, -299, "#291a18", 3.7);
    }
    // sharp white brow angling down toward the nose
    line(c, -8, -320, -48, -310, "#3c2a21", 10.5);
    line(c, -9, -320, -47, -311, white, 6.6);
    if (stage >= 2) line(c, -10, -322, -39, -314, "rgba(255,245,234,.32)", 2.8);
    // long hooked nose tip warmth and nostril
    ellipse(c, -68, -274, 8, 5.5, "rgba(244,178,150,.4)");
    ellipse(c, -60, -268, 4, 2.6, "rgba(102,44,38,.62)");
    // long curled white moustache
    c.save();
    c.lineCap = "round";
    var droop = stage >= 3 ? 8 : stage >= 2 ? 4 : 0;
    c.beginPath();
    c.moveTo(-52, -267);
    c.bezierCurveTo(-63, -263, -76, -256 + droop, -87, -268 + droop);
    c.strokeStyle = "#857765";
    c.lineWidth = 10.5;
    c.stroke();
    c.strokeStyle = white;
    c.lineWidth = 6.5;
    c.stroke();
    c.restore();
    // mouth line
    if (stage < 2) {
      c.beginPath();
      c.moveTo(-52, -256);
      c.quadraticCurveTo(-44, -250, -33, -255);
      c.strokeStyle = "#43231c";
      c.lineWidth = 3.6;
      c.lineCap = "round";
      c.stroke();
    } else if (stage === 2) {
      ellipse(c, -41, -253, 12, 6.5, "#421c1b", "#321210", 2.4);
      line(c, -51, -254, -30, -254, "#fff0d3", 2.6);
    } else {
      ellipse(c, -40, -252, 13, 9.5, "#3c1618", "#2c0d0e", 2.6);
      ellipse(c, -39, -246, 7, 3.2, "#9a4a49");
    }
    // pointed goatee
    c.beginPath();
    c.moveTo(-48, -250);
    c.bezierCurveTo(-58, -234, -55, -219, -52, -205);
    c.bezierCurveTo(-40, -219, -29, -234, -25, -243);
    c.quadraticCurveTo(-38, -237, -48, -250);
    c.closePath();
    c.fillStyle = white;
    c.fill();
    c.strokeStyle = "#897a67";
    c.lineWidth = 2.4;
    c.stroke();
    if (stage >= 2) {
      for (var td = 0; td < 2; td++) {
        var ph = (t * 0.76 + td * 0.45) % 1;
        drawTearDrop(c, -39 - ph * 8, -293 + ph * 35, 4.3 - ph * 1.1, 0.92 - ph * 0.28);
      }
    }
    // striped top hat in profile
    var hatTilt = [0.035, 0.07, 0.14, 0.24, 0.28][stage] || 0;
    c.save();
    c.translate(-3, -334);
    c.rotate(hatTilt);
    c.translate(3, 334);
    c.save();
    c.beginPath();
    c.moveTo(-45, -342);
    c.lineTo(-39, -402);
    c.quadraticCurveTo(2, -411, 40, -397);
    c.lineTo(38, -342);
    c.closePath();
    c.fillStyle = "#f3ead8";
    c.fill();
    c.clip();
    for (var hx = -72; hx < 56; hx += 25) {
      c.fillStyle = "#b33438";
      c.beginPath();
      c.moveTo(hx, -414);
      c.lineTo(hx + 11, -414);
      c.lineTo(hx + 18, -338);
      c.lineTo(hx + 6, -338);
      c.closePath();
      c.fill();
    }
    c.fillStyle = "rgba(52,30,24,.15)";
    c.fillRect(22, -410, 30, 80);
    rr(c, -48, -371, 89, 17, 3);
    c.fillStyle = "#17395f";
    c.fill();
    c.restore();
    c.beginPath();
    c.moveTo(-45, -342);
    c.lineTo(-39, -402);
    c.quadraticCurveTo(2, -411, 40, -397);
    c.lineTo(38, -342);
    c.closePath();
    c.strokeStyle = "#2c1d17";
    c.lineWidth = 4;
    c.lineJoin = "round";
    c.stroke();
    line(c, -36, -372, 35, -372, "#e9c575", 2);
    star(c, -17, -362, 7.3, white, -0.12);
    star(c, 7, -362, 7.6, white);
    star(c, 27, -361, 6.4, white, 0.15);
    c.beginPath();
    c.ellipse(-4, -342, 61, 10.5, 0, 0, TAU);
    c.fillStyle = "#f0e6d1";
    c.fill();
    c.strokeStyle = "#2c1d17";
    c.lineWidth = 3.6;
    c.stroke();
    c.save();
    c.beginPath();
    c.ellipse(-4, -342, 61, 10.5, 0, Math.PI, TAU);
    c.strokeStyle = "#9c2930";
    c.lineWidth = 3.6;
    c.stroke();
    c.restore();
    if (stage >= 3) {
      poly(c, [[8, -401], [29, -397], [24, -384], [14, -388], [7, -380]], "#111a25", "#d6ad5e", 2);
      line(c, 18, -406, 25, -387, "#7b1f26", 2.4);
    }
    c.restore();
    // money-bag weapon arm, drawn from the shoulder to the bag's handle
    var pose = getBossBagPose(b, t);
    var handX = pose.x + Math.sin(pose.rot) * 35 * pose.s;
    var handY = pose.y - Math.cos(pose.rot) * 35 * pose.s;
    var shoulder = [-14, -224];
    var elbow = [(shoulder[0] + handX) / 2 - 12, (shoulder[1] + handY) / 2 + 18];
    drawLimbs(c, [shoulder, elbow, [handX, handY]], 22, navyLight, navyDark);
    star(c, (shoulder[0] + elbow[0]) / 2 - 1, (shoulder[1] + elbow[1]) / 2 + 1, 6.4, white, -0.1);
    ellipse(c, handX, handY + 1, 12, 10, "#a92e33", "#3d1316", 2.5);
    drawMoneyBag(c, pose.x, pose.y, pose.s, pose.rot);
    ellipse(c, handX, handY, 10.5, 11, skin, ink, 2.4);
    line(c, handX - 5, handY + 1, handX + 4, handY + 4, "rgba(103,56,40,.46)", 1.6);
    c.restore();
    c.restore();
  }

  function getBriefcasePose(p, t) {
    var rest = { x: 92, y: -104, rot: 0.02, s: 1 };
    if (p.blocking) return { x: 104, y: -188, rot: -0.1, s: 1.02 };
    if (p.attack) {
      var at = p.attack;
      var tt = at.t;
      var st = at.startup;
      var ac = at.active;
      var rc = at.recovery;
      var wind;
      var hit;
      if (at.kind === "heavy") {
        wind = { x: 78, y: -258, rot: -0.52, s: 1.04 };
        hit = { x: 151, y: -154, rot: 0.43, s: 1.08 };
      } else {
        wind = { x: 80, y: -136, rot: -0.18, s: 1.02 };
        hit = { x: 143, y: -171, rot: -0.48, s: 1.04 };
      }
      if (tt < st) return lerpBagPose(rest, wind, easeOut(tt / st));
      if (tt < st + ac) return lerpBagPose(wind, hit, easeOut(clamp((tt - st) / Math.min(ac, 0.09), 0, 1)));
      return lerpBagPose(hit, rest, easeInOut(clamp((tt - st - ac) / rc, 0, 1)));
    }
    return {
      x: rest.x + Math.sin(t * 2.2) * 2.4,
      y: rest.y + Math.sin(t * 2.2 + 0.7) * 2.4,
      rot: rest.rot + Math.sin(t * 1.9) * 0.025,
      s: 1,
    };
  }

  // 都市牛马: a bipedal office bull in profile, wearing a white shirt, blue tie
  // and lanyard badge, holding his briefcase as the weapon. He faces right.
  function drawUrbanBull(c, p, t, opts) {
    opts = opts || {};
    var ko = clamp(opts.ko || 0, 0, 1);
    var air = Math.max(0, p.air || 0);
    var atk = p.attack;
    var swing = p.moving && air < 1 ? Math.sin(t * 12) : 0;
    var ink = "#2b1915";
    var dark = "#54211d";
    var body = "#813229";
    var bodyLight = "#9d4335";
    var shirt = "#fbf6ea";
    var shirtShade = "#d6d4c9";
    var tie = "#1d395d";
    c.save();
    c.translate(p.x, GROUND);
    var shScale = 1 - Math.min(0.42, air / 360);
    ellipse(c, 2, 4, 85 * shScale, 13 * shScale, "rgba(0,0,0,.44)");
    c.translate(0, -air);
    if (ko > 0) {
      c.rotate(-Math.PI * 0.48 * easeInOut(ko));
      c.translate(9 * ko, -4 * ko);
    } else if (p.hurtT > 0) {
      c.rotate(-0.065);
    } else if (atk) {
      c.rotate(atk.kind === "heavy" ? 0.04 : 0.025);
    } else if (air > 1) {
      c.rotate(clamp(p.vy / 1800, -0.09, 0.09));
    }
    if (p.flash > 0) c.filter = "brightness(1.6) saturate(.94)";
    // little tail behind the trousers
    c.save();
    c.lineCap = "round";
    c.strokeStyle = ink;
    c.lineWidth = 11;
    c.beginPath();
    c.moveTo(-33, -118);
    c.quadraticCurveTo(-67, -136 + Math.sin(t * 3.1) * 5, -68, -106);
    c.stroke();
    c.strokeStyle = dark;
    c.lineWidth = 6.5;
    c.beginPath();
    c.moveTo(-33, -118);
    c.quadraticCurveTo(-67, -136 + Math.sin(t * 3.1) * 5, -68, -106);
    c.stroke();
    ellipse(c, -68, -101, 9, 13, "#241614", ink, 2.2);
    c.restore();
    // far office arm tucked behind the back
    drawLimbs(c, [[-24, -214], [-35, -181], [-14, -162]], 19, shirtShade, ink);
    ellipse(c, -12, -158, 9, 10, "#733029", ink, 2.4);
    // far leg and hoof
    drawLimbs(c, [[-15, -123], [-22 - swing * 5, -66], [-22 + swing * 13, -18]], 28, dark, ink);
    ellipse(c, -17 + swing * 13, -6, 22, 10, "#18100e", "#0b0807", 3);
    // near leg and hoof
    drawLimbs(c, [[18, -124], [28 + swing * 9, -65], [30 - swing * 12, -17]], 30, body, ink);
    ellipse(c, 34 - swing * 12, -5, 23, 10, "#1a110f", "#0b0807", 3.2);
    ellipse(c, 29 - swing * 12, -8, 10, 3.2, "rgba(224,172,122,.35)");
    // hip and shirt
    ellipse(c, -2, -125, 39, 25, body, ink, 3.6);
    c.beginPath();
    c.moveTo(-36, -131);
    c.quadraticCurveTo(-49, -168, -35, -209);
    c.quadraticCurveTo(-24, -232, -2, -235);
    c.quadraticCurveTo(24, -236, 39, -218);
    c.quadraticCurveTo(53, -197, 48, -169);
    c.lineTo(45, -133);
    c.quadraticCurveTo(9, -116, -36, -131);
    c.closePath();
    c.fillStyle = gradient(c, -42, -225, 50, -128, [
      [0, shirtShade],
      [0.25, "#f0ede3"],
      [0.68, shirt],
      [1, "#e5e1d5"],
    ]);
    c.fill();
    c.strokeStyle = ink;
    c.lineWidth = 3.8;
    c.lineJoin = "round";
    c.stroke();
    // fabric folds on the white office shirt
    c.save();
    c.globalAlpha = 0.38;
    c.strokeStyle = "#8f897e";
    c.lineWidth = 2;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-23, -180);
    c.quadraticCurveTo(-15, -163, -21, -145);
    c.moveTo(32, -152);
    c.quadraticCurveTo(39, -150, 46, -151);
    c.moveTo(-27, -218);
    c.quadraticCurveTo(-15, -211, -9, -197);
    c.stroke();
    c.restore();
    // blue tie
    poly(c, [[10, -236], [30, -231], [26, -216], [8, -223]], "#182e4d", ink, 2.3);
    c.beginPath();
    c.moveTo(15, -217);
    c.lineTo(29, -219);
    c.lineTo(38, -173);
    c.lineTo(28, -158);
    c.lineTo(20, -173);
    c.closePath();
    c.fillStyle = gradient(c, 15, -218, 36, -160, [[0, "#315a86"], [0.5, tie], [1, "#10243e"]]);
    c.fill();
    c.strokeStyle = "#0b1b31";
    c.lineWidth = 2.6;
    c.stroke();
    line(c, 20, -214, 28, -173, "rgba(125,177,224,.35)", 2);
    // white shirt collar
    poly(c, [[-11, -234], [8, -243], [13, -226], [-3, -221]], "#fffdf6", "#4c443b", 2.4);
    poly(c, [[28, -238], [46, -221], [30, -216], [20, -228]], "#fffdf6", "#4c443b", 2.4);
    // lanyard and office badge
    c.save();
    c.strokeStyle = "#2e5d8a";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-2, -235);
    c.quadraticCurveTo(-10, -216, 2, -202);
    c.moveTo(17, -230);
    c.quadraticCurveTo(7, -214, 11, -201);
    c.stroke();
    c.restore();
    rr(c, -3, -203, 27, 32, 4);
    c.fillStyle = "#2d5c86";
    c.fill();
    c.strokeStyle = "#152b42";
    c.lineWidth = 2.2;
    c.stroke();
    rr(c, 0, -200, 21, 24, 2.5);
    c.fillStyle = "#fffdf4";
    c.fill();
    ellipse(c, 10.5, -191, 4, 4, "#2f5b84");
    line(c, 4, -186, 17, -186, "#6c879d", 2.2);
    line(c, 5, -182, 16, -182, "#8ba0b0", 1.8);
    ellipse(c, 18, -179, 2.3, 2.3, "#3ea4cc");
    // neck
    drawLimbs(c, [[5, -229], [16, -252]], 28, body, ink);
    // far ear and horns
    poly(c, [[-7, -268], [-31, -280], [-24, -254]], "#7e3029", ink, 2.6);
    poly(c, [[-8, -268], [-23, -274], [-19, -259]], "#b05d49");
    c.save();
    c.fillStyle = "#d9c9aa";
    c.strokeStyle = "#49392a";
    c.lineWidth = 3.2;
    c.beginPath();
    c.moveTo(8, -284);
    c.bezierCurveTo(-11, -291, -25, -311, -21, -337);
    c.bezierCurveTo(-5, -321, 8, -307, 26, -296);
    c.closePath();
    c.fill();
    c.stroke();
    c.strokeStyle = "#a28c6b";
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-15, -310);
    c.quadraticCurveTo(-8, -306, -3, -311);
    c.moveTo(-19, -323);
    c.quadraticCurveTo(-12, -319, -6, -324);
    c.stroke();
    c.fillStyle = "#f2e6cc";
    c.strokeStyle = "#49392a";
    c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(30, -285);
    c.bezierCurveTo(49, -293, 61, -313, 55, -340);
    c.bezierCurveTo(74, -318, 69, -290, 48, -274);
    c.closePath();
    c.fill();
    c.stroke();
    c.strokeStyle = "#b19b79";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(41, -300);
    c.quadraticCurveTo(50, -303, 56, -309);
    c.moveTo(46, -312);
    c.quadraticCurveTo(54, -317, 59, -322);
    c.stroke();
    c.restore();
    // bull head in profile, facing right
    ellipse(c, 18, -260, 37, 39, ink);
    ellipse(c, 18, -261, 34, 36, gradient(c, -12, -292, 52, -228, [
      [0, "#a5493a"],
      [0.5, "#87342a"],
      [1, "#67271f"],
    ]));
    // dark tuft of hair on top of the head, between the horns
    poly(c, [[-5, -286], [3, -299], [10, -291], [17, -303], [23, -291], [34, -298], [37, -284], [23, -279], [5, -280]], "#2b1b16");
    // brow and eye (glancing right at the Boss)
    c.save();
    c.translate(42, -267);
    c.rotate(0.07);
    ellipse(c, 0, 0, 10.6, 6.2, "#fffaf0", "#2f1b15", 2.5);
    ellipse(c, 4.6, -0.2, 3, 3.5, "#1b110d");
    ellipse(c, 5.5, -1.3, 1, 1, "rgba(255,255,255,.8)");
    c.restore();
    line(c, 27, -282, 53, -273, "#241512", 7.4);
    line(c, 27, -282, 53, -273, "#3a2118", 2.2);
    // cream-tan muzzle and dark nose
    ellipse(c, 53, -245, 28, 21, ink);
    ellipse(c, 52, -245, 25, 18, gradient(c, 33, -264, 76, -226, [
      [0, "#e1b693"],
      [0.55, "#cc9370"],
      [1, "#ae7757"],
    ]));
    ellipse(c, 74, -252, 10, 8, "#3a2420", "#1f1311", 2.4);
    ellipse(c, 77, -250, 3.5, 3, "rgba(255,225,199,.25)");
    line(c, 74, -236, 55, -231, "#5a2f25", 2.4);
    line(c, 55, -231, 47, -237, "#5a2f25", 2.2);
    ellipse(c, 53, -253, 11, 3.5, "rgba(255,235,205,.22)");
    // thick brass nose ring
    c.save();
    c.strokeStyle = "#4d3317";
    c.lineWidth = 8;
    c.beginPath();
    c.ellipse(67, -239, 11.5, 12.5, 0, 0.05, Math.PI * 0.93);
    c.stroke();
    c.strokeStyle = "#e2b65a";
    c.lineWidth = 4.8;
    c.stroke();
    c.strokeStyle = "#fff1b2";
    c.lineWidth = 1.4;
    c.beginPath();
    c.ellipse(67, -239, 11.5, 12.5, 0, 0.14, Math.PI * 0.58);
    c.stroke();
    c.restore();
    // briefcase arm and weapon
    var pose = getBriefcasePose(p, t);
    var handX = pose.x + Math.sin(pose.rot) * 35 * pose.s;
    var handY = pose.y - Math.cos(pose.rot) * 35 * pose.s;
    var shoulder = [29, -218];
    var elbow = [
      lerp(shoulder[0], handX, 0.47) + (p.blocking ? -5 : 10),
      lerp(shoulder[1], handY, 0.55) + (p.blocking ? 14 : 15),
    ];
    // rolled-up white sleeve (upper arm)
    drawLimbs(c, [shoulder, elbow], 24, shirt, ink);
    c.save();
    c.globalAlpha = 0.35;
    line(c, shoulder[0] - 3, shoulder[1] + 2, elbow[0] - 6, elbow[1] - 15, "#8d887d", 2);
    line(c, shoulder[0] + 5, shoulder[1] + 6, elbow[0] + 1, elbow[1] - 10, "#8d887d", 2);
    c.restore();
    ellipse(c, elbow[0], elbow[1], 14, 10, "#f8f3e7", ink, 2.8);
    // maroon forearm and hand
    drawLimbs(c, [elbow, [handX, handY]], 20, "#8a372d", ink);
    c.save();
    c.globalAlpha = 0.36;
    line(c, elbow[0] + 3, elbow[1] - 2, handX - 4, handY - 8, "#d98d72", 3.2);
    c.restore();
    if (atk && atk.t >= atk.startup && atk.t < atk.startup + atk.active) {
      c.save();
      c.globalAlpha = 0.46;
      c.strokeStyle = atk.kind === "heavy" ? "#ffe28c" : "#e2fbdf";
      c.lineWidth = atk.kind === "heavy" ? 5 : 3.2;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(handX - 38, handY - 44);
      c.quadraticCurveTo(handX + 12, handY - 86, handX + 54, handY - 26);
      c.moveTo(handX - 26, handY - 22);
      c.quadraticCurveTo(handX + 20, handY - 52, handX + 50, handY - 8);
      c.stroke();
      c.restore();
    }
    drawBriefcase(c, pose.x, pose.y, pose.s, pose.rot);
    ellipse(c, handX, handY, 11, 11, "#8a372d", ink, 2.6);
    line(c, handX - 4, handY + 1, handX + 4, handY + 2, "rgba(48,25,19,.5)", 1.6);
    c.restore();
  }

  /* ---------------- Mode state, battle rules and timers ---------------- */
  function createVersusState() {
    return {
      phase: "intro",
      introT: 0,
      bannerStage: 0,
      fightTime: 0,
      roundRemaining: CFG.roundSeconds,
      koAt: 0,
      koElapsed: 0,
      resultShown: false,
      winner: null,
      loser: null,
      timeout: false,
      finalRoundTime: 0,
      bossBlockPlan: null,
      player: {
        x: 250,
        air: 0,
        vy: 0,
        hp: 100,
        maxHp: CFG.player.maxHp,
        attack: null,
        blocking: false,
        hitstun: 0,
        hurtT: 0,
        flash: 0,
        moving: false,
        hits: 0,
        lastHitAt: -1,
        ko: false,
      },
      boss: {
        x: 708,
        hp: CFG.boss.maxHp,
        maxHp: CFG.boss.maxHp,
        state: "idle",
        attack: null,
        aiTimer: 0.92,
        blockT: 0,
        hurtT: 0,
        poise: 0,
        hits: 0,
        lastHitAt: -1,
        flash: 0,
        moving: false,
        lastMove: "",
        ko: false,
      },
    };
  }

  function startMode(mode) {
    if (mode !== "beat" && mode !== "versus") return;
    state.hasBeenFocused = true;
    audio.unlock();
    state.screen = mode;
    state.mode = mode;
    state.paused = false;
    state.shake = 0;
    state.flash = 0;
    state.particles = [];
    state.floaters = [];
    ui.koVisible = false;
    ui.bannerStage = -1;
    keys.left = false;
    keys.right = false;
    keys.block = false;
    show(pauseOverlay, false);
    show(resultOverlay, false);
    show(koBanner, false);
    show(fightBanner, false);
    koBanner.classList.remove("ko-banner--versus");
    if (mode === "beat") {
      state.beat = {
        hp: 100,
        maxHp: 100,
        nextHand: "left",
        punch: null,
        cooldown: 0,
        queued: false,
        hits: 0,
        phase: "fight",
        startTime: state.time,
        koAt: 0,
        koAge: 0,
        resultShown: false,
      };
      state.versus = null;
      audio.startMusic("beat");
      audio.sfx("select");
      announce("原地暴打Boss开始。按鼠标左键，左右拳套手自动交替出拳。");
    } else {
      state.versus = createVersusState();
      state.beat = null;
      audio.startMusic("versus");
      audio.sfx("select");
      setFightBanner("ROUND 1");
      announce("与Boss对打开始。A、D 移动，W 跳跃，S 防御，J 快拍，K 重砸。");
    }
    syncScreenUi();
  }

  function backToMenu() {
    state.screen = "menu";
    state.mode = null;
    state.paused = false;
    state.beat = null;
    state.versus = null;
    state.shake = 0;
    state.flash = 0;
    state.particles = [];
    state.floaters = [];
    ui.koVisible = false;
    ui.bannerStage = -1;
    keys.left = false;
    keys.right = false;
    keys.block = false;
    audio.stopMusic();
    audio.duck(false);
    show(pauseOverlay, false);
    show(resultOverlay, false);
    show(koBanner, false);
    show(fightBanner, false);
    show(bossHeadbar, false);
    syncScreenUi();
    announce("模式选择。按 Esc 关闭游戏窗口。");
  }

  function requestCloseGame() {
    if (!postHost({ type: "closeGame" })) {
      try {
        window.close();
      } catch (e) {}
    }
  }

  function setFightBanner(text) {
    fightBanner.textContent = text;
    fightBanner.classList.remove("hidden");
    fightBanner.style.animation = "none";
    void fightBanner.offsetWidth;
    fightBanner.style.animation = "";
  }

  function syncScreenUi() {
    shell.dataset.screen = state.screen;
    show(menuScreen, state.screen === "menu");
    show(hudVersus, state.screen === "versus");
    show(bossHeadbar, state.screen === "beat" && state.beat && state.beat.phase === "fight");
    shell.classList.toggle("is-beat-fight", state.screen === "beat" && state.beat && state.beat.phase === "fight" && !state.paused);
  }

  function syncHud() {
    show(hudVersus, state.screen === "versus");
    var b = state.beat;
    if (state.screen === "beat" && b) {
      var bh = clamp(b.hp, 0, b.maxHp);
      bossHeadFill.style.width = (bh / b.maxHp) * 100 + "%";
      bossHeadHp.textContent = "HP " + Math.ceil(bh) + "%";
      show(bossHeadbar, b.phase === "fight");
    } else {
      show(bossHeadbar, false);
    }
    var v = state.versus;
    if (state.screen === "versus" && v) {
      hpPlayerFill.style.width = clamp(v.player.hp / v.player.maxHp, 0, 1) * 100 + "%";
      hpBossFill.style.width = clamp(v.boss.hp / v.boss.maxHp, 0, 1) * 100 + "%";
      roundClock.textContent = formatRound(v.roundRemaining);
      roundClockWrap.classList.toggle("is-urgent", v.roundRemaining <= 30 && v.phase === "fight");
    }
    show(koBanner, ui.koVisible);
    shell.classList.toggle("is-beat-fight", state.screen === "beat" && b && b.phase === "fight" && !state.paused);
  }

  function setPaused(paused) {
    if (state.paused === paused) return;
    state.paused = paused;
    show(pauseOverlay, paused);
    audio.duck(paused);
    if (paused) {
      keys.left = false;
      keys.right = false;
      keys.block = false;
      announce("游戏已暂停，摸鱼时长仍在累计。");
    } else {
      state.hasBeenFocused = true;
      announce("继续游戏。");
    }
  }

  /* ----- 模式一：原地暴打老板 ----- */
  function beginBeatPunch() {
    var b = state.beat;
    if (!b || b.phase !== "fight" || state.paused) return;
    if (b.punch) {
      b.queued = true;
      return;
    }
    var hand = b.nextHand;
    b.nextHand = hand === "left" ? "right" : "left";
    b.punch = { hand: hand, t: 0, hit: false };
    b.cooldown = 0;
    audio.sfx("punch");
  }

  function queueBeatPunch() {
    var b = state.beat;
    if (!b || b.phase !== "fight" || state.paused) return;
    if (b.punch) {
      b.queued = true;
      return;
    }
    if (b.cooldown > 0) {
      b.queued = true;
      return;
    }
    beginBeatPunch();
  }

  function beatImpact(punch) {
    var b = state.beat;
    if (!b || b.phase !== "fight") return;
    var crit = Math.random() < 0.18;
    var dmg = crit ? 3 : 2;
    b.hp = Math.max(0, b.hp - dmg);
    b.hits++;
    var hx = 480 + (punch.hand === "left" ? -44 : 44);
    var hy = GROUND + 5 - 264 * CFG.beatBossScale;
    addImpact(hx, hy, crit ? 1.55 : 1, crit ? "#fff3a3" : "#ffd886");
    var floaterX = 480 + (b.hits % 2 === 0 ? -128 : 128) + rand(-12, 12);
    var floaterY = 238 + (b.hits % 3) * 19;
    addFloater((crit ? "暴击 -" : "-") + dmg, floaterX, floaterY, crit ? "#fff0a0" : "#ffe6a8", crit ? 29 : 24, 0.58);
    state.shake = Math.max(state.shake, crit ? 10 : 6);
    audio.sfx(crit ? "heavy" : "hit");
    if (b.hp <= 0) {
      b.phase = "ko";
      b.koAt = state.time;
      b.koAge = 0;
      b.punch = null;
      b.queued = false;
      ui.koVisible = true;
      koBanner.classList.remove("ko-banner--versus");
      show(koBanner, true);
      state.shake = 17;
      audio.sfx("ko");
      window.setTimeout(function () {
        if (state.screen === "beat" && state.beat && state.beat.phase === "ko") audio.sfx("soul");
      }, 420);
      addSparkBurst(480, 240, 44, ["#fff5bc", "#ffd36f", "#88efd9", "#ffffff"], 430);
      announce("KO！Boss被打倒了，灵魂正在离开身体。");
    } else {
      announce("Boss剩余 " + Math.ceil(b.hp) + " 点血量。");
    }
  }

  function updateBeat(dt) {
    var b = state.beat;
    if (!b) return;
    if (b.phase === "fight") {
      if (b.punch) {
        var p = b.punch;
        p.t += dt;
        if (!p.hit && p.t >= CFG.beatImpactAt) {
          p.hit = true;
          beatImpact(p);
          if (b.phase !== "fight") return;
        }
        if (p.t >= CFG.beatPunchDuration) {
          b.punch = null;
          if (b.queued && b.phase === "fight") {
            b.queued = false;
            beginBeatPunch();
          } else {
            b.queued = false;
            b.cooldown = 0.035;
          }
        }
      } else if (b.cooldown > 0) {
        b.cooldown = Math.max(0, b.cooldown - dt);
        if (b.queued && b.cooldown <= 0) {
          b.queued = false;
          beginBeatPunch();
        }
      }
    } else if (b.phase === "ko") {
      b.koAge += dt;
      if (!b.resultShown && b.koAge >= 2.95) {
        b.resultShown = true;
        b.phase = "result";
        ui.koVisible = false;
        hideKoTemporarily();
        showBeatResult();
      }
    }
  }

  function hideKoTemporarily() {
    show(koBanner, false);
  }

  function showBeatResult() {
    var b = state.beat;
    if (!b) return;
    resultKicker.textContent = "DING DING DING · 原地暴打";
    resultTitle.textContent = "大仇得报！";
    resultDesc.textContent = "Boss被打得鼻青脸肿，连灵魂都飘走了。今日怨气 -100%。";
    resultTime.textContent = formatRound(state.time - b.startTime);
    resultTotal.textContent = formatMoye(currentMoyeMs());
    show(resultOverlay, true);
    audio.sfx("result");
    syncScreenUi();
    announce("大仇得报！Boss被打倒了。可以再来一局或返回模式选择。");
  }

  /* ----- 模式二：与老板对打 ----- */
  function startPlayerAttack(kind) {
    var v = state.versus;
    if (state.screen !== "versus" || state.paused || !v || v.phase !== "fight") return;
    var p = v.player;
    if (p.hp <= 0 || p.hitstun > 0 || p.attack || p.blocking) return;
    var template = CFG.player[kind];
    if (!template) return;
    p.attack = Object.assign({}, template, { t: 0, hit: false });
    audio.sfx("swing");
    if (v.boss.state === "idle" && v.boss.x - p.x < 275) {
      v.bossBlockPlan = { at: state.time + (kind === "heavy" ? 0.13 : 0.105), chance: kind === "heavy" ? 0.4 : 0.28 };
    }
  }

  function tryJump() {
    var v = state.versus;
    if (state.screen !== "versus" || state.paused || !v || v.phase !== "fight") return;
    var p = v.player;
    if (p.air > 0 || p.hitstun > 0 || p.attack || keys.block) return;
    p.vy = CFG.player.jumpSpeed;
    p.air = 1;
    audio.sfx("jump");
  }

  function tryPlayerHit(atk) {
    var v = state.versus;
    var p = v.player;
    var b = v.boss;
    if (b.hp <= 0 || p.hp <= 0) return;
    var dist = b.x - p.x;
    if (dist > atk.reach || dist < 10) return;
    if (p.air > 92) return;
    atk.hit = true;
    var blocked = b.state === "block" && b.blockT > 0;
    var dmg = atk.damage;
    var hx = (p.x + b.x) / 2 + 15;
    var hy = GROUND - 190;
    if (blocked) {
      dmg = Math.max(1, Math.round(dmg * 0.25));
      b.x = clamp(b.x + 4, 300, 850);
      addSparkBurst(hx, hy, 8, ["#a6ece5", "#ffffff", "#b7d7eb"], 185);
      addFloater("格挡", hx, hy - 80, "#b9f2ee", 20, 0.62);
      state.shake = Math.max(state.shake, 3);
      audio.sfx("block");
    } else {
      b.hp = Math.max(0, b.hp - dmg);
      p.hits++;
      p.lastHitAt = v.fightTime;
      b.flash = 1;
      b.x = clamp(b.x + atk.knockback, 300, 850);
      addImpact(hx, hy, atk.kind === "heavy" ? 1.55 : 1, atk.kind === "heavy" ? "#ffd770" : "#fff0b8");
      addFloater("-" + dmg, hx, hy - 78, atk.kind === "heavy" ? "#ffe69c" : "#fff5d3", atk.kind === "heavy" ? 32 : 25);
      state.shake = Math.max(state.shake, atk.kind === "heavy" ? 10 : 5);
      audio.sfx(atk.kind === "heavy" ? "heavy" : "hit");
      b.poise += atk.kind === "heavy" ? 14 : 5;
      if (b.hp <= 0) {
        b.ko = true;
        b.attack = null;
        b.state = "idle";
        b.blockT = 0;
        endVersus("player", false);
        return;
      }
      if (b.state === "idle") {
        b.state = "hurt";
        b.hurtT = atk.kind === "heavy" ? 0.24 : 0.11;
        b.attack = null;
      } else if (b.state === "attack" && b.poise >= 28) {
        b.state = "hurt";
        b.hurtT = 0.28;
        b.attack = null;
        b.aiTimer = Math.max(b.aiTimer, 0.18);
        addFloater("打断！", hx, hy - 114, "#bff7e5", 20, 0.72);
      }
    }
    announce("Boss剩余 " + Math.ceil(b.hp) + " 点血量。");
  }

  function tryBossHit(atk) {
    var v = state.versus;
    var p = v.player;
    var b = v.boss;
    if (p.hp <= 0 || b.hp <= 0) return;
    var dist = b.x - p.x;
    if (dist > atk.reach) return;
    if (p.air > atk.maxAir) return;
    atk.hit = true;
    var blocked = p.blocking && p.air <= 0;
    var dmg = blocked ? Math.max(1, Math.round(atk.damage * 0.24)) : atk.damage;
    p.hp = Math.max(0, p.hp - dmg);
    b.hits++;
    b.lastHitAt = v.fightTime;
    var hx = (p.x + b.x) / 2 - 15;
    var hy = GROUND - 182;
    if (blocked) {
      p.x = Math.max(108, p.x - atk.knockback * 0.27);
      addSparkBurst(hx, hy, 9, ["#a7ede3", "#ffffff", "#b9d8eb"], 180);
      addFloater("格挡 -" + dmg, hx, hy - 76, "#baf4ef", 20, 0.62);
      state.shake = Math.max(state.shake, 4);
      audio.sfx("block");
    } else {
      p.hitstun = atk.stun;
      p.attack = null;
      p.flash = 1;
      p.hurtT = Math.min(0.32, atk.stun);
      p.blocking = false;
      p.x = Math.max(108, p.x - atk.knockback);
      addImpact(hx, hy, atk.kind === "slam" ? 1.8 : 1.2, "#ff926b");
      addFloater("-" + dmg, hx, hy - 72, "#ffbea6", atk.kind === "slam" ? 33 : 27);
      state.shake = Math.max(state.shake, atk.kind === "slam" ? 14 : 8);
      state.flash = Math.max(state.flash, atk.kind === "slam" ? 0.3 : 0.16);
      audio.sfx(atk.kind === "slam" ? "heavy" : "hurt");
    }
    if (p.hp <= 0) {
      p.ko = true;
      p.attack = null;
      p.hitstun = 0;
      p.blocking = false;
      endVersus("boss", false);
      return;
    }
    announce("你剩余 " + Math.ceil(p.hp) + " 点血量。");
  }

  function updatePlayer(dt) {
    var v = state.versus;
    var p = v.player;
    var b = v.boss;
    if (p.flash > 0) p.flash = Math.max(0, p.flash - dt * 5.5);
    if (p.hurtT > 0) p.hurtT = Math.max(0, p.hurtT - dt);
    if (p.air > 0 || p.vy > 0) {
      p.air += p.vy * dt;
      p.vy -= CFG.player.gravity * dt;
      if (p.air <= 0) {
        p.air = 0;
        p.vy = 0;
      }
    }
    if (p.hitstun > 0) {
      p.hitstun -= dt;
      p.moving = false;
      p.blocking = false;
      return;
    }
    p.blocking = keys.block && p.air <= 0 && !p.attack;
    if (p.attack) {
      var atk = p.attack;
      atk.t += dt;
      if (!atk.hit && atk.t >= atk.startup && atk.t <= atk.startup + atk.active) {
        tryPlayerHit(atk);
        if (v.phase !== "fight") return;
      }
      if (p.attack && p.attack.t >= atk.startup + atk.active + atk.recovery) p.attack = null;
      p.moving = false;
      return;
    }
    if (p.blocking) {
      p.moving = false;
      return;
    }
    var dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (dir !== 0) {
      var old = p.x;
      var nx = clamp(p.x + dir * CFG.player.moveSpeed * dt, 108, 670);
      if (dir > 0) nx = Math.min(nx, b.x - 188);
      if (dir < 0) nx = Math.max(nx, b.x - 460);
      p.x = nx;
      p.moving = Math.abs(nx - old) > 0.05;
    } else {
      p.moving = false;
    }
  }

  function updateBoss(dt) {
    var v = state.versus;
    var p = v.player;
    var b = v.boss;
    if (b.flash > 0) b.flash = Math.max(0, b.flash - dt * 5.5);
    if (b.hp <= 0) return;
    if (v.bossBlockPlan && state.time >= v.bossBlockPlan.at) {
      var plan = v.bossBlockPlan;
      v.bossBlockPlan = null;
      if (b.state === "idle" && b.x - p.x < 280 && Math.random() < plan.chance) {
        b.state = "block";
        b.blockT = 0.35;
        b.aiTimer = Math.max(b.aiTimer, 0.35);
      }
    }
    if (b.state === "hurt") {
      b.hurtT -= dt;
      b.moving = false;
      if (b.hurtT <= 0) {
        b.state = "idle";
        b.aiTimer = Math.max(b.aiTimer, 0.04);
      }
      return;
    }
    if (b.state === "block") {
      b.blockT -= dt;
      b.moving = false;
      if (b.blockT <= 0) {
        b.state = "idle";
        b.aiTimer = Math.max(b.aiTimer, 0.26);
      }
      return;
    }
    if (b.state === "attack" && b.attack) {
      var atk = b.attack;
      atk.t += dt;
      b.moving = false;
      if (!atk.hit && atk.t >= atk.startup && atk.t <= atk.startup + atk.active) {
        tryBossHit(atk);
        if (v.phase !== "fight") return;
      }
      if (b.state === "attack" && b.attack === atk && atk.t >= atk.startup + atk.active + atk.recovery) {
        b.state = "idle";
        b.attack = null;
        b.poise = 0;
        b.aiTimer = rand(0.28, 0.58);
      }
      return;
    }
    b.state = "idle";
    var dist = b.x - p.x;
    b.aiTimer -= dt;
    if (dist > 205) {
      b.x = Math.max(p.x + 202, b.x - CFG.boss.moveSpeed * dt);
      b.moving = true;
    } else if (dist < 180) {
      b.x = Math.min(850, b.x + 68 * dt);
      b.moving = true;
    } else {
      b.moving = false;
    }
    b.x = clamp(b.x, 300, 850);
    if (p.x > b.x - 188) p.x = b.x - 188;
    if (b.aiTimer < -0.75) b.aiTimer = -0.75;
    if (b.aiTimer <= 0 && dist <= 305 && dist >= 186) {
      var weights = dist < 235 ? [0.3, 0.36, 0.34] : [0.4, 0.33, 0.27];
      if (b.lastMove === "slam") weights = [0.46, 0.34, 0.2];
      if (b.lastMove === "sweep") weights = [0.43, 0.24, 0.33];
      var roll = Math.random();
      var kind = "poke";
      if (roll > weights[0] + weights[1]) kind = "slam";
      else if (roll > weights[0]) kind = "sweep";
      b.lastMove = kind;
      var template = CFG.boss.moves[kind];
      b.attack = Object.assign({}, template, { t: 0, hit: false });
      b.state = "attack";
      b.poise = 0;
      b.aiTimer = 0;
      audio.sfx("telegraph");
      announce("Boss正在蓄力：" + template.label + "。");
    }
  }

  function endVersus(winner, timeout) {
    var v = state.versus;
    if (!v || v.phase !== "fight") return;
    v.phase = "ko";
    v.winner = winner;
    v.loser = winner === "player" ? "boss" : "player";
    v.timeout = !!timeout;
    v.koAt = state.time;
    v.koElapsed = 0;
    v.finalRoundTime = v.fightTime;
    v.player.blocking = false;
    v.player.attack = null;
    v.player.hitstun = 0;
    v.boss.attack = null;
    v.boss.state = "idle";
    v.boss.blockT = 0;
    v.boss.moving = false;
    ui.koVisible = true;
    koBanner.classList.add("ko-banner--versus");
    show(koBanner, true);
    show(fightBanner, false);
    state.shake = 18;
    audio.sfx("ko");
    addImpact(480, 300, 2.4, "#ffe59a");
    addSparkBurst(480, 300, 48, ["#fff5c2", "#ffd26e", "#ff9d56", "#fff"], 460);
    announce(winner === "player" ? "KO！你赢了！" : "KO！Boss赢了。");
    syncScreenUi();
  }

  function resolveVersusTimeout() {
    var v = state.versus;
    if (!v || v.phase !== "fight") return;
    var p = v.player;
    var b = v.boss;
    var winner;
    if (p.hp !== b.hp) winner = p.hp > b.hp ? "player" : "boss";
    else if (p.hits !== b.hits) winner = p.hits > b.hits ? "player" : "boss";
    else if (p.lastHitAt !== b.lastHitAt) winner = p.lastHitAt > b.lastHitAt ? "player" : "boss";
    else winner = Math.random() < 0.5 ? "player" : "boss";
    var loser = winner === "player" ? "boss" : "player";
    if (loser === "boss") {
      b.hp = 0;
      b.ko = true;
    } else {
      p.hp = 0;
      p.ko = true;
    }
    addFloater("时间到 · 判定", 480, 190, "#ffe6a1", 34, 1.25);
    v.player.attack = null;
    v.boss.attack = null;
    endVersus(winner, true);
  }

  function showVersusResult() {
    var v = state.versus;
    if (!v || v.resultShown) return;
    v.resultShown = true;
    v.phase = "result";
    ui.koVisible = false;
    show(koBanner, false);
    resultKicker.textContent = v.timeout ? "TIME UP · 血量判定" : "K.O. · 对战结束";
    if (v.winner === "player") {
      resultTitle.textContent = "你赢了！";
      resultDesc.textContent = v.timeout
        ? "三分钟到，血量判定你占上风，Boss当场归零认栽。下一局继续守住优势。"
        : "都市牛马挥着公文包更胜一筹，把攥着钱袋的Boss打得认了栽。";
    } else {
      resultTitle.textContent = "Boss赢了…";
      resultDesc.textContent = v.timeout
        ? "三分钟到，血量判定Boss占上风。看看回放，下一局用格挡和公文包重砸找回场子。"
        : "胜败乃兵家常事。护好公文包，观察Boss钱袋的前摇，下一局找回场子。";
    }
    resultTime.textContent = formatRound(v.finalRoundTime);
    resultTotal.textContent = formatMoye(currentMoyeMs());
    show(resultOverlay, true);
    audio.sfx("result");
    announce(v.winner === "player" ? "你赢了！" : "Boss赢了。可以再来一局或返回模式选择。");
  }

  function updateVersus(dt) {
    var v = state.versus;
    if (!v) return;
    var p = v.player;
    var b = v.boss;
    if (v.phase === "intro") {
      v.introT += dt;
      if (v.bannerStage === 0 && v.introT >= 0.46) {
        v.bannerStage = 1;
        setFightBanner("FIGHT!");
        audio.sfx("fight");
      }
      if (v.bannerStage === 1 && v.introT >= 1.18) {
        v.bannerStage = 2;
        show(fightBanner, false);
      }
      if (v.introT >= CFG.introSeconds) v.phase = "fight";
      updateParticles(dt);
      return;
    }
    if (v.phase === "fight") {
      v.fightTime += dt;
      v.roundRemaining = Math.max(0, CFG.roundSeconds - v.fightTime);
      updatePlayer(dt);
      if (v.phase === "fight") updateBoss(dt);
      if (v.phase === "fight" && v.roundRemaining <= 0) resolveVersusTimeout();
    } else if (v.phase === "ko") {
      v.koElapsed += dt;
      if (v.koElapsed >= CFG.koResultDelay && !v.resultShown) showVersusResult();
    }
    updateParticles(dt);
  }

  /* ---------------- Frame rendering ---------------- */
  function bossCaneAngle(b, t) {
    var idle = -0.12 + Math.sin(t * 2.1) * 0.025;
    if (b.state === "block") return -0.46;
    if (b.state === "hurt") return -0.48;
    var at = b.attack;
    if (b.state === "attack" && at) {
      var tt = at.t;
      var st = at.startup;
      var ac = at.active;
      var rc = at.recovery;
      if (at.kind === "poke") {
        if (tt < st) return lerp(-0.12, -2.3, easeOut(tt / st));
        if (tt < st + ac) return lerp(-2.3, -1.52, easeOut(clamp((tt - st) / 0.075, 0, 1)));
        return lerp(-1.52, -0.12, easeInOut(clamp((tt - st - ac) / rc, 0, 1)));
      }
      if (at.kind === "sweep") {
        if (tt < st) return lerp(-0.12, -2.45, easeOut(tt / st));
        if (tt < st + ac) return lerp(-2.45, -1.13, easeInOut(clamp((tt - st) / (ac * 0.75), 0, 1)));
        return lerp(-1.13, -0.12, easeInOut(clamp((tt - st - ac) / rc, 0, 1)));
      }
      if (tt < st) return lerp(-0.12, -2.95, easeOut(tt / st));
      if (tt < st + ac) return lerp(-2.95, -0.26, easeIn(clamp((tt - st) / 0.085, 0, 1)));
      return lerp(-0.26, -0.12, easeInOut(clamp((tt - st - ac) / rc, 0, 1)));
    }
    return idle;
  }

  function bossLean(b) {
    if (b.state === "block") return 0.025;
    if (b.state === "hurt") return 0.075;
    if (b.state === "attack" && b.attack) {
      var at = b.attack;
      var st = at.startup;
      var ac = at.active;
      var rc = at.recovery;
      if (at.t < st) return lerp(0, 0.035, easeOut(at.t / st));
      if (at.t < st + ac) return lerp(0.035, -0.095, easeOut(clamp((at.t - st) / (ac * 0.6), 0, 1)));
      return lerp(-0.095, 0, easeInOut(clamp((at.t - st - ac) / rc, 0, 1)));
    }
    return 0;
  }

  function drawBossTelegraph(c, b, t) {
    if (b.state !== "attack" || !b.attack) return;
    var at = b.attack;
    if (at.t >= at.startup) return;
    var progress = clamp(at.t / at.startup, 0, 1);
    var pulse = 0.22 + 0.22 * (0.5 + 0.5 * Math.sin(t * 22));
    var x1 = b.x - at.reach;
    var width = at.reach - 22;
    c.save();
    c.globalAlpha = 1;
    c.fillStyle = "rgba(255,109,73," + (pulse * (0.5 + progress * 0.5)).toFixed(3) + ")";
    rr(c, x1, GROUND - 10, width, 12, 6);
    c.fill();
    c.strokeStyle = "rgba(255,232,168," + (0.35 + progress * 0.48).toFixed(3) + ")";
    c.lineWidth = 2.4;
    c.stroke();
    for (var i = 0; i < 4; i++) {
      var tx = x1 + 11 + i * ((width - 22) / 3);
      line(c, tx, GROUND - 31, tx - 8, GROUND - 20, "rgba(255,216,140," + (0.5 + progress * 0.4).toFixed(3) + ")", 3);
    }
    c.font = '800 12px "Microsoft YaHei UI", "Microsoft YaHei", sans-serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineWidth = 4;
    c.strokeStyle = "rgba(29,10,7,.9)";
    c.fillStyle = "#ffe2aa";
    var hint = at.label + (at.kind === "poke" ? " · 防御减伤" : " · 可跳起躲避");
    c.strokeText(hint, b.x - at.reach / 2, GROUND - 46);
    c.fillText(hint, b.x - at.reach / 2, GROUND - 46);
    // telegraph glints on the money bag
    var bagPose = getBossBagPose(b, t);
    c.globalAlpha = 0.78;
    star(
      c,
      b.x + bagPose.x * CFG.versusBossScale,
      GROUND + bagPose.y * CFG.versusBossScale - 46 * bagPose.s,
      14 + 7 * Math.sin(t * 18),
      "#ffe8a2",
      t * 3,
    );
    c.restore();
  }

  function drawFighterShield(c, x, y, facingRight, t) {
    c.save();
    c.globalAlpha = 0.31 + 0.08 * Math.sin(t * 10);
    c.strokeStyle = "#a5f0e5";
    c.lineWidth = 7;
    c.shadowColor = "#73dccd";
    c.shadowBlur = 16;
    c.beginPath();
    if (facingRight) c.arc(x, y, 69, -1.0, 1.0);
    else c.arc(x, y, 69, Math.PI - 1.0, Math.PI + 1.0);
    c.stroke();
    c.restore();
  }

  function drawBeatScene(c, t) {
    drawArena(c, t, "beat");
    var b = state.beat;
    if (!b) return;
    var ko = b.phase === "fight" ? 0 : easeInOut(clamp(b.koAge / 0.85, 0, 1));
    drawBossFrontV2(c, 480, GROUND + 5, CFG.beatBossScale, b.hp, t, {
      eyeLook: b.phase === "fight" ? Math.sin(t * 0.9) * 0.85 : 0,
      ko: ko,
    });
    if (b.phase === "fight") drawBeatHands(c, b, t);
    if (b.phase !== "fight" && ko >= 0.16) {
      var sp = clamp((b.koAge - 0.36) / 2.55, 0, 1);
      drawSoul(c, 480 - 104, GROUND - 92, t, sp);
    }
    if (b.phase === "fight" && b.hits < 4) {
      c.save();
      c.globalAlpha = 0.86;
      c.font = '700 13px "Microsoft YaHei UI", "Microsoft YaHei", sans-serif';
      c.textAlign = "center";
      c.fillStyle = "#ffe2aa";
      c.strokeStyle = "rgba(18,10,7,.9)";
      c.lineWidth = 4;
      c.strokeText("鼠标左键 · 左右手自动交替出拳", 480, 507);
      c.fillText("鼠标左键 · 左右手自动交替出拳", 480, 507);
      c.restore();
    }
  }

  function drawVersusScene(c, t) {
    drawArena(c, t, "versus");
    var v = state.versus;
    if (!v) return;
    var p = v.player;
    var b = v.boss;
    var koBoss = 0;
    var koPlayer = 0;
    if (v.phase === "ko" || v.phase === "result") {
      var k = easeInOut(clamp(v.koElapsed / 0.86, 0, 1));
      if (v.loser === "boss") koBoss = k;
      else if (v.loser === "player") koPlayer = k;
    }
    drawBossTelegraph(c, b, t);
    drawBossProfile(c, b, t, koBoss);
    if (b.state === "block" && koBoss < 0.05) drawFighterShield(c, b.x - 72, GROUND - 185, false, t);
    drawUrbanBull(c, p, t, { ko: koPlayer });
    if (p.blocking && koPlayer < 0.05) drawFighterShield(c, p.x + 72, GROUND - 184, true, t);
  }

  function render() {
    var c = ctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, W, H);
    c.fillStyle = "#030a08";
    c.fillRect(0, 0, W, H);
    c.save();
    var sh = Math.min(14, state.shake);
    if (sh > 0.1) {
      c.translate(
        Math.sin(state.time * 91) * sh * 0.52 + Math.cos(state.time * 53) * sh * 0.2 - 10,
        Math.cos(state.time * 77) * sh * 0.4 + Math.sin(state.time * 47) * sh * 0.14 - 6,
      );
      c.scale(1.022, 1.018);
    }
    if (state.screen === "menu") drawMenuBackdrop(c, state.time);
    else if (state.screen === "beat") drawBeatScene(c, state.time);
    else if (state.screen === "versus") drawVersusScene(c, state.time);
    c.restore();
    if (state.flash > 0.01) {
      c.save();
      c.globalAlpha = clamp(state.flash * 0.65, 0, 0.28);
      c.fillStyle = "#fff4dc";
      c.fillRect(0, 0, W, H);
      c.restore();
    }
    drawParticles(c);
  }

  /* ---------------- Input / window-focus rules ---------------- */
  function activeBattle() {
    if (state.paused) return false;
    if (state.screen === "beat") return !!(state.beat && state.beat.phase === "fight");
    if (state.screen === "versus") return !!(state.versus && (state.versus.phase === "fight" || state.versus.phase === "intro"));
    return false;
  }

  function onWindowBlur() {
    if (!state.hasBeenFocused) return;
    keys.left = false;
    keys.right = false;
    keys.block = false;
    if (activeBattle()) setPaused(true);
  }

  window.addEventListener("focus", function () {
    state.hasBeenFocused = true;
  });
  window.addEventListener("blur", onWindowBlur);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) onWindowBlur();
  });

  window.addEventListener(
    "pointerdown",
    function (event) {
      state.hasBeenFocused = true;
      audio.unlock();
      if (
        state.screen === "beat" &&
        state.beat &&
        state.beat.phase === "fight" &&
        !state.paused &&
        event.button === 0 &&
        !(event.target && typeof event.target.closest === "function" && event.target.closest("button"))
      ) {
        queueBeatPunch();
      }
    },
    true,
  );

  window.addEventListener("keydown", function (event) {
    var key = event.key;
    var k = key.toLowerCase();
    if (key === "Escape") {
      event.preventDefault();
      if (state.screen === "menu") {
        requestCloseGame();
      } else {
        backToMenu();
      }
      return;
    }
    state.hasBeenFocused = true;
    audio.unlock();
    if (state.paused) {
      if (key === " " || key === "Enter") {
        event.preventDefault();
        setPaused(false);
      }
      return;
    }
    if (state.screen !== "versus" || !state.versus) return;
    var v = state.versus;
    if (v.phase !== "fight") return;
    var managed = ["a", "d", "w", "s", "j", "k", "arrowleft", "arrowright", "arrowup", "arrowdown", " "];
    if (managed.indexOf(k) >= 0) event.preventDefault();
    if (k === "a" || k === "arrowleft") keys.left = true;
    else if (k === "d" || k === "arrowright") keys.right = true;
    else if (k === "s" || k === "arrowdown") keys.block = true;
    else if (!event.repeat) {
      if (k === "w" || k === "arrowup") tryJump();
      else if (k === "j") startPlayerAttack("jab");
      else if (k === "k") startPlayerAttack("heavy");
    }
  });

  window.addEventListener("keyup", function (event) {
    var k = event.key.toLowerCase();
    if (k === "a" || k === "arrowleft") keys.left = false;
    if (k === "d" || k === "arrowright") keys.right = false;
    if (k === "s" || k === "arrowdown") keys.block = false;
  });

  $("btn-beat").addEventListener("click", function () {
    startMode("beat");
  });
  $("btn-versus").addEventListener("click", function () {
    startMode("versus");
  });
  $("result-again").addEventListener("click", function () {
    if (state.mode) startMode(state.mode);
  });
  $("result-menu").addEventListener("click", backToMenu);
  $("resume-btn").addEventListener("click", function () {
    setPaused(false);
  });
  pauseOverlay.addEventListener("click", function (event) {
    if (event.target === pauseOverlay) setPaused(false);
  });

  /* ---------------- Main animation loop ---------------- */
  var lastFrameTs = 0;
  function frame(ts) {
    if (!lastFrameTs) lastFrameTs = ts;
    var dt = Math.min(0.05, Math.max(0, (ts - lastFrameTs) / 1000));
    lastFrameTs = ts;
    if (!state.paused) {
      state.time += dt;
      state.frame++;
      if (state.shake > 0.05) state.shake *= Math.pow(0.003, dt);
      else state.shake = 0;
      if (state.flash > 0) state.flash = Math.max(0, state.flash - dt * 3.8);
      if (state.screen === "beat") updateBeat(dt);
      else if (state.screen === "versus") updateVersus(dt);
      else updateParticles(dt);
    }
    render();
    syncHud();
    window.requestAnimationFrame(frame);
  }

  syncScreenUi();
  syncHud();
  fitStage();
  paintMoye();
  state.hasBeenFocused = document.hasFocus();
  postHost({ type: "gameReady" });
  window.requestAnimationFrame(frame);

  // Read-only/diagnostic hooks used by the automated UI checks (not linked from the UI).
  window.__GAME_TEST__ = {
    state: state,
    CFG: CFG,
    startMode: startMode,
    backToMenu: backToMenu,
    queueBeatPunch: queueBeatPunch,
    startPlayerAttack: startPlayerAttack,
    tryJump: tryJump,
    setPaused: setPaused,
    damageBoss: function (amount) {
      var v = state.versus;
      if (!v) return;
      v.boss.hp = Math.max(0, v.boss.hp - amount);
      if (v.boss.hp <= 0 && v.phase === "fight") {
        v.boss.ko = true;
        endVersus("player", false);
      }
    },
    damagePlayer: function (amount) {
      var v = state.versus;
      if (!v) return;
      v.player.hp = Math.max(0, v.player.hp - amount);
      if (v.player.hp <= 0 && v.phase === "fight") {
        v.player.ko = true;
        endVersus("boss", false);
      }
    },
    finishRoundClock: function () {
      var v = state.versus;
      if (!v) return;
      v.phase = "fight";
      v.fightTime = CFG.roundSeconds;
      v.roundRemaining = 0;
      resolveVersusTimeout();
    },
    showVersusResultNow: function () {
      var v = state.versus;
      if (!v) return;
      if (v.phase !== "ko" && v.phase !== "result") return;
      v.koElapsed = Math.max(v.koElapsed, CFG.koResultDelay);
      showVersusResult();
    },
    getAudio: function () {
      return { volume: audioVolume, muted: audioMuted, initialized: !!audio.ctx };
    },
    simulate: function (seconds) {
      var remain = Math.max(0, Number(seconds) || 0);
      var step = 1 / 60;
      while (remain > 0.0001) {
        var d = Math.min(step, remain);
        remain -= d;
        state.time += d;
        if (state.screen === "beat") updateBeat(d);
        else if (state.screen === "versus") updateVersus(d);
        updateParticles(d);
      }
      syncHud();
      render();
    },
    pressKey: function (k, down) {
      if (k === "a") keys.left = !!down;
      if (k === "d") keys.right = !!down;
      if (k === "s") keys.block = !!down;
    },
  };
})();
