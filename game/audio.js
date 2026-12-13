// audio.js — WebAudio synth: card swipe, hit thud, coin, calliope swell. No audio files.
function synthAudio() {
  var ctx = null;
  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, gain, slideTo) {
    var ac = ensure();
    if (!ac) return;
    var osc = ac.createOscillator();
    var g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, ac.currentTime);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + dur);
    g.gain.setValueAtTime(gain || 0.12, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
    osc.connect(g).connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + dur);
  }
  function noise(dur, gain, filterFreq) {
    var ac = ensure();
    if (!ac) return;
    var buffer = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    var src = ac.createBufferSource();
    src.buffer = buffer;
    var filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq || 1200;
    var g = ac.createGain();
    g.gain.value = gain || 0.15;
    src.connect(filter).connect(g).connect(ac.destination);
    src.start();
  }
  return {
    unlock: ensure,
    card: function () { noise(0.14, 0.1, 2400); },
    hit: function () { tone(110, 0.18, 'triangle', 0.22, 48); noise(0.1, 0.12, 500); },
    block: function () { tone(320, 0.12, 'square', 0.06, 210); },
    coin: function () { tone(1180, 0.09, 'sine', 0.1); setTimeout(function () { tone(1560, 0.14, 'sine', 0.1); }, 70); },
    calliope: function () { noise(0.3, 0.09, 700); tone(196, 0.25, 'sawtooth', 0.04, 392); },
    hurt: function () { tone(180, 0.22, 'sawtooth', 0.14, 80); },
    heal: function () { tone(523, 0.2, 'sine', 0.09); setTimeout(function () { tone(784, 0.28, 'sine', 0.09); }, 110); },
    victory: function () {
      [392, 523, 659, 784].forEach(function (f, i) {
        setTimeout(function () { tone(f, 0.34, 'triangle', 0.12); }, i * 140);
      });
    },
    defeat: function () {
      [330, 262, 196, 131].forEach(function (f, i) {
        setTimeout(function () { tone(f, 0.4, 'triangle', 0.12); }, i * 180);
      });
    }
  };
}
window.AL = window.AL || {};
AL.audio = synthAudio();
