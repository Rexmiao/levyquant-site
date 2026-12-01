/*
 * Lévy Quant hub: "orbits with jumps" figure for the Why Lévy Quant section.
 * Particles orbit a central mass under gravity (smooth drift), with a little
 * random noise (diffusion); now and then one makes a sudden, heavy-tailed jump
 * to a new orbit (drawn in the spark colour). A picture of the three parts of a
 * Lévy process, not a model of any market.
 *
 * Hosts: elements with [data-orbits]. Pauses off-screen and in hidden tabs,
 * caps at about 40 fps, and draws a single still frame when the visitor asks
 * for reduced motion.
 */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  var TIME_SCALE = 0.1; // simulation time units per second
  var SUBSTEPS = 4;
  var TRAIL = 42;

  function readColors() {
    var s = getComputedStyle(document.documentElement);
    var light = document.documentElement.getAttribute("data-theme") === "light";
    return {
      accent: s.getPropertyValue("--accent").trim() || "#9cf0df",
      spark: s.getPropertyValue("--spark").trim() || "#ffb27a",
      muted: s.getPropertyValue("--text-light").trim() || "#adbdca",
      divider: s.getPropertyValue("--divider").trim() || "#2e4356",
      light: light,
    };
  }

  function rand(a, b) {
    return a + Math.random() * (b - a);
  }

  // Standard normal via Box–Muller.
  function gauss() {
    var u = 1 - Math.random();
    var v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  // Heavy-tailed jump size: Pareto with tail index 1.5, clipped.
  function paretoJump() {
    var x = 0.06 * Math.pow(1 - Math.random(), -1 / 1.5);
    return Math.min(x, 0.5);
  }

  function Orbits(host) {
    this.host = host;
    this.canvas = document.createElement("canvas");
    this.canvas.setAttribute("aria-hidden", "true");
    host.insertBefore(this.canvas, host.firstChild);
    this.ctx = this.canvas.getContext("2d");
    this.colors = readColors();
    this.visible = true;
    this.running = false;
    this.last = 0;
    this.jumps = [];
    this.nextJump = rand(0.3, 0.9);
    this.resize();
    this.seed();
  }

  Orbits.prototype.resize = function () {
    var rect = this.host.getBoundingClientRect();
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(1, Math.round(rect.width));
    this.height = Math.max(1, Math.round(rect.height));
    this.canvas.width = Math.round(this.width * ratio);
    this.canvas.height = Math.round(this.height * ratio);
    this.canvas.style.width = this.width + "px";
    this.canvas.style.height = this.height + "px";
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // The orbital plane is drawn tilted: a wide, flat ellipse that spans the
    // whole frame, edge to edge.
    this.cx = this.width / 2;
    this.cy = this.height / 2;
    this.ax = this.width * 0.49;
    this.ay = this.height * 0.46;
  };

  Orbits.prototype.circular = function (p, r, angle) {
    var a = angle === undefined ? rand(0, 2 * Math.PI) : angle;
    var v = Math.sqrt(1 / r) * rand(0.94, 1.04);
    p.x = r * Math.cos(a);
    p.y = r * Math.sin(a);
    p.vx = -v * Math.sin(a) * p.dir;
    p.vy = v * Math.cos(a) * p.dir;
    p.trail = [];
  };

  Orbits.prototype.seed = function () {
    var n = this.width < 600 ? 26 : 44;
    this.particles = [];
    for (var i = 0; i < n; i++) {
      var p = { dir: 1, size: rand(1.1, 2.1) };
      // sqrt spreads the particles evenly over the disc, out to its rim
      this.circular(p, Math.sqrt(rand(0.04, 0.95)));
      this.particles.push(p);
    }
  };

  Orbits.prototype.step = function (dt) {
    var h = dt / SUBSTEPS;
    var noise = 0.035 * Math.sqrt(h);
    for (var k = 0; k < SUBSTEPS; k++) {
      for (var i = 0; i < this.particles.length; i++) {
        var p = this.particles[i];
        var r2 = p.x * p.x + p.y * p.y + 0.004; // softened
        var inv = 1 / (r2 * Math.sqrt(r2));
        p.vx += -p.x * inv * h + noise * gauss();
        p.vy += -p.y * inv * h + noise * gauss();
        p.x += p.vx * h;
        p.y += p.vy * h;
        var r = Math.sqrt(p.x * p.x + p.y * p.y);
        if (r > 1.25 || r < 0.08) this.circular(p, Math.sqrt(rand(0.06, 0.92)));
      }
    }
    for (var j = 0; j < this.particles.length; j++) {
      var q = this.particles[j];
      q.trail.push(q.x, q.y);
      if (q.trail.length > TRAIL * 2) q.trail.splice(0, 2);
    }
    // Jumps arrive at random times; their sizes are heavy-tailed.
    this.nextJump -= dt;
    if (this.nextJump <= 0) {
      this.jump();
      this.nextJump = -Math.log(1 - Math.random()) * 0.11; // mean 0.11 sim units (about 1.1 s)
    }
  };

  Orbits.prototype.jump = function () {
    var p = this.particles[Math.floor(Math.random() * this.particles.length)];
    var r = Math.sqrt(p.x * p.x + p.y * p.y);
    var size = paretoJump();
    var nr = Math.max(0.16, Math.min(0.97, r + (Math.random() < 0.5 ? -size : size)));
    var from = { x: p.x, y: p.y };
    // Same direction from the centre, new orbit radius: the jump is a step
    // outward or inward, not a teleport across the picture.
    this.circular(p, nr, Math.atan2(p.y, p.x));
    this.jumps.push({ x0: from.x, y0: from.y, x1: p.x, y1: p.y, age: 0, big: size > 0.2 });
  };

  Orbits.prototype.toScreen = function (x, y) {
    return [this.cx + x * this.ax, this.cy + y * this.ay];
  };

  Orbits.prototype.draw = function (dtSeconds) {
    var ctx = this.ctx;
    var c = this.colors;
    var strength = c.light ? 1.6 : 1;
    ctx.clearRect(0, 0, this.width, this.height);

    // Faint orbit guides.
    ctx.strokeStyle = c.divider;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 1;
    [0.3, 0.55, 0.8, 0.98].forEach(function (g) {
      ctx.beginPath();
      ctx.ellipse(this.cx, this.cy, g * this.ax, g * this.ay, 0, 0, 2 * Math.PI);
      ctx.stroke();
    }, this);

    // Central mass with a soft glow.
    var glow = ctx.createRadialGradient(this.cx, this.cy, 0, this.cx, this.cy, this.ay * 0.55);
    glow.addColorStop(0, c.accent);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.22 * strength;
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(this.cx, this.cy, this.ay * 0.55, 0, 2 * Math.PI);
    ctx.fill();
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = c.accent;
    ctx.beginPath();
    ctx.arc(this.cx, this.cy, 3.2, 0, 2 * Math.PI);
    ctx.fill();

    // Trails and particles (smooth drift plus noise).
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = c.light ? 1.2 : 1;
    for (var i = 0; i < this.particles.length; i++) {
      var p = this.particles[i];
      var t = p.trail;
      for (var k = 2; k < t.length; k += 2) {
        var a = this.toScreen(t[k - 2], t[k - 1]);
        var b = this.toScreen(t[k], t[k + 1]);
        ctx.globalAlpha = Math.min(1, (k / t.length) * 0.55 * strength);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
      var s = this.toScreen(p.x, p.y);
      ctx.globalAlpha = Math.min(1, 0.85 * strength);
      ctx.fillStyle = c.accent;
      ctx.beginPath();
      ctx.arc(s[0], s[1], p.size, 0, 2 * Math.PI);
      ctx.fill();
    }

    // Jumps: a dashed spark-coloured line from the old position to the new
    // orbit, fading over about 1.4 s.
    ctx.strokeStyle = c.spark;
    ctx.fillStyle = c.spark;
    ctx.setLineDash([3, 3]);
    for (var j = this.jumps.length - 1; j >= 0; j--) {
      var jp = this.jumps[j];
      jp.age += dtSeconds;
      var life = 1 - jp.age / 1.4;
      if (life <= 0) {
        this.jumps.splice(j, 1);
        continue;
      }
      var p0 = this.toScreen(jp.x0, jp.y0);
      var p1 = this.toScreen(jp.x1, jp.y1);
      ctx.globalAlpha = Math.min(1, life * 0.9 * strength);
      ctx.lineWidth = jp.big ? 1.6 : 1.1;
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(p1[0], p1[1], 2 + 3 * (1 - life), 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  };

  Orbits.prototype.frame = function (now) {
    if (!this.running) return;
    var self = this;
    this.raf = requestAnimationFrame(function (t) {
      self.frame(t);
    });
    if (this.last && now - this.last < 24) return; // about 40 fps cap
    var dt = this.last ? Math.min((now - this.last) / 1000, 0.1) : 1 / 40;
    this.last = now;
    this.step(dt * TIME_SCALE);
    this.draw(dt);
  };

  Orbits.prototype.start = function () {
    if (this.running || !this.visible || document.hidden || (reduceMotion && reduceMotion.matches)) return;
    this.running = true;
    this.last = 0;
    var self = this;
    this.raf = requestAnimationFrame(function (t) {
      self.frame(t);
    });
  };

  Orbits.prototype.stop = function () {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
  };

  // A still frame: let the system run silently for a moment so trails exist.
  Orbits.prototype.still = function () {
    for (var i = 0; i < 60; i++) this.step(0.025 * TIME_SCALE * 4);
    this.jump();
    this.jump();
    this.draw(0.2);
  };

  function init() {
    var hosts = document.querySelectorAll("[data-orbits]");
    if (!hosts.length || !window.requestAnimationFrame) return;
    var items = [];
    for (var i = 0; i < hosts.length; i++) items.push(new Orbits(hosts[i]));

    items.forEach(function (o) {
      o.still();
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          items.forEach(function (o) {
            if (o.host === entry.target) {
              o.visible = entry.isIntersecting;
              if (o.visible) o.start();
              else o.stop();
            }
          });
        });
      });
      items.forEach(function (o) {
        io.observe(o.host);
      });
    } else {
      items.forEach(function (o) {
        o.start();
      });
    }

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        items.forEach(function (o) {
          var wasNarrow = o.width < 600;
          o.resize();
          if (wasNarrow !== o.width < 600) o.seed();
          if (!o.running) o.still();
        });
      }, 150);
    });

    new MutationObserver(function () {
      var colors = readColors();
      items.forEach(function (o) {
        o.colors = colors;
        if (!o.running) o.draw(0);
      });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    document.addEventListener("visibilitychange", function () {
      items.forEach(function (o) {
        if (document.hidden) o.stop();
        else o.start();
      });
    });

    if (reduceMotion && reduceMotion.addEventListener) {
      reduceMotion.addEventListener("change", function () {
        items.forEach(function (o) {
          if (reduceMotion.matches) {
            o.stop();
            o.still();
          } else {
            o.start();
          }
        });
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
