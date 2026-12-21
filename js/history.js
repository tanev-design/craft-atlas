/* ==========================================================================
   PLINTA DESIGN & ART HISTORY MUSEUM + INTERACTIVE FINE ART STUDIO
   1. 1-Point & 2-Point Perspective Horizon Simulator (Live Canvas)
   2. Chiaroscuro & Value Physics Light Studio (Per-Pixel Plaster Sphere)
   3. Composition & Architectural Framing Overlay Lab (Live SVG Overlays)
   4. Interactive 13-Movement History Timeline (Filter, Search, HEX & Prompt Copy)
   5. Vitruvian Triad (3 Pillars) & Dieter Rams' 10 Principles
   ========================================================================== */

(function () {
  "use strict";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeEraImage(imgPath) {
    const clean = String(imgPath || "assets/plinta/hero-plinth.jpg").trim();
    return clean.replace(/\.png$/i, ".jpg");
  }

  async function copyTextSafe(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fallback below
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
    return true;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("copy-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2000);
  }

  function clamp(v, lo, hi) {
    return Math.min(hi, Math.max(lo, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lineIntersect(p1, p2, p3, p4) {
    const denom = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
    if (Math.abs(denom) < 1e-6) {
      return { x: (p2.x + p4.x) * 0.5, y: (p2.y + p4.y) * 0.5 };
    }
    const a = p1.x * p2.y - p1.y * p2.x;
    const b = p3.x * p4.y - p3.y * p4.x;
    return {
      x: (a * (p3.x - p4.x) - (p1.x - p2.x) * b) / denom,
      y: (a * (p3.y - p4.y) - (p1.y - p2.y) * b) / denom
    };
  }

  function verticalRayIntersect(xLine, p1, p2) {
    const dx = p2.x - p1.x;
    if (Math.abs(dx) < 1e-6) return { x: xLine, y: p1.y };
    const t = (xLine - p1.x) / dx;
    return { x: xLine, y: p1.y + t * (p2.y - p1.y) };
  }

  function pointOnRay(p1, p2, t) {
    return { x: lerp(p1.x, p2.x, t), y: lerp(p1.y, p2.y, t) };
  }

  function bilinearQuad(tl, tr, br, bl, u, v) {
    const top = pointOnRay(tl, tr, u);
    const bot = pointOnRay(bl, br, u);
    return pointOnRay(top, bot, v);
  }

  function drawPoly(ctx, pts, fill, stroke, lineWidth) {
    if (!pts.length) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth || 1.25;
      ctx.stroke();
    }
  }

  function drawBadge(ctx, x, y, text, accentColor) {
    ctx.save();
    ctx.font = '600 11px "JetBrains Mono", ui-monospace, monospace';
    const w = ctx.measureText(text).width + 16;
    const h = 22;
    const rx = clamp(x - w / 2, 10, 900 - w - 10);
    const ry = clamp(y - h / 2, 10, 540 - h - 10);
    ctx.fillStyle = "rgba(6, 11, 20, 0.88)";
    ctx.strokeStyle = accentColor || "rgba(56, 189, 248, 0.72)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(rx, ry, w, h, 6);
    else ctx.rect(rx, ry, w, h);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f3f7fd";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, rx + w / 2, ry + h / 2 + 0.5);
    ctx.restore();
  }

  /* ========================================================================
     STUDIO 1: 1-POINT & 2-POINT PERSPECTIVE HORIZON SIMULATOR
     ======================================================================== */
  function initPerspectiveStudio() {
    const canvas = document.getElementById("perspective-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const horizonSlider = document.getElementById("persp-horizon");
    const spreadSlider = document.getElementById("persp-spread");
    const horizonVal = document.getElementById("persp-horizon-val");
    const spreadVal = document.getElementById("persp-spread-val");
    const spreadLabel = document.getElementById("persp-spread-label");
    const raysBtn = document.getElementById("persp-rays-toggle");
    const modeBtns = document.querySelectorAll("[data-persp-mode]");
    const presetBtns = document.querySelectorAll("[data-persp-preset]");

    const metricMode = document.getElementById("persp-metric-mode");
    const metricHl = document.getElementById("persp-metric-hl");
    const metricLens = document.getElementById("persp-metric-lens");
    const lessonText = document.getElementById("persp-lesson-text");

    const LOGICAL_W = 900;
    const LOGICAL_H = 540;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;

    const state = {
      mode: "2pt",
      horizonPct: 46,
      spreadPct: 76,
      showRays: true,
      dragging: false
    };

    function drawBlueprintBackdrop(hy) {
      const grad = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      grad.addColorStop(0, "#050b16");
      grad.addColorStop(clamp(hy / LOGICAL_H, 0.12, 0.88), "#0b1a33");
      grad.addColorStop(1, "#070f1d");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Architectural border ruler ticks
      ctx.save();
      ctx.strokeStyle = "rgba(196, 224, 255, 0.14)";
      ctx.lineWidth = 1;
      for (let x = 30; x < LOGICAL_W; x += 30) {
        const len = x % 90 === 0 ? 8 : 4;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, len);
        ctx.moveTo(x, LOGICAL_H);
        ctx.lineTo(x, LOGICAL_H - len);
        ctx.stroke();
      }
      for (let y = 30; y < LOGICAL_H; y += 30) {
        const len = y % 90 === 0 ? 8 : 4;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(len, y);
        ctx.moveTo(LOGICAL_W, y);
        ctx.lineTo(LOGICAL_W - len, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawHorizonAndMarkers(hy, vps) {
      ctx.save();
      // Luminous horizon line
      ctx.strokeStyle = "rgba(56, 189, 248, 0.62)";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(0, hy);
      ctx.lineTo(LOGICAL_W, hy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Horizon label on right margin
      drawBadge(ctx, LOGICAL_W - 68, hy - 16, `HL ${state.horizonPct}%`, "rgba(56, 189, 248, 0.8)");

      vps.forEach((vp) => {
        const clampedX = clamp(vp.x, 18, LOGICAL_W - 18);
        const offCanvas = vp.x < 12 || vp.x > LOGICAL_W - 12;

        ctx.fillStyle = "#38bdf8";
        ctx.strokeStyle = "#060b14";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(clampedX, hy - 6);
        ctx.lineTo(clampedX + 6, hy);
        ctx.lineTo(clampedX, hy + 6);
        ctx.lineTo(clampedX - 6, hy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const label = offCanvas
          ? `${vp.label} (${vp.x < 0 ? "Off-Left" : "Off-Right"})`
          : vp.label;
        drawBadge(ctx, clampedX, hy - 20, label, "#38bdf8");
      });
      ctx.restore();
    }

    function draw2PointScene(hy) {
      const cx = LOGICAL_W * 0.5;
      const spreadNorm = (state.spreadPct - 20) / 76; // 0 .. 1
      const halfDist = LOGICAL_W * (0.24 + spreadNorm * 0.44);
      const vpL = { x: cx - halfDist, y: hy, label: "VP-L" };
      const vpR = { x: cx + halfDist, y: hy, label: "VP-R" };

      // 1. Perspective ground grid converging to VP-L and VP-R
      ctx.save();
      ctx.strokeStyle = "rgba(130, 178, 255, 0.13)";
      ctx.lineWidth = 1;
      const gridOrigin = { x: cx, y: LOGICAL_H + 120 };
      const steps = 9;
      for (let i = 1; i <= steps; i++) {
        const t = i / (steps + 1);
        const pL = pointOnRay(gridOrigin, vpL, t * 0.78);
        const pR = pointOnRay(gridOrigin, vpR, t * 0.78);
        ctx.beginPath();
        ctx.moveTo(pL.x, pL.y);
        ctx.lineTo(vpR.x, vpR.y);
        ctx.moveTo(pR.x, pR.y);
        ctx.lineTo(vpL.x, vpL.y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Construct architectural stepped mineral plinth
      // Shift vertical anchor gently so the pavilion stays framed cleanly across 20%..80% HL
      const spineX = cx - 18;
      const plinthBaseY = lerp(474, 412, (state.horizonPct - 20) / 60);
      const plinthTopY = plinthBaseY - 46;

      const P_fb = { x: spineX, y: plinthBaseY };
      const P_ft = { x: spineX, y: plinthTopY };

      const wFracL = lerp(0.32, 0.21, spreadNorm);
      const wFracR = lerp(0.38, 0.25, spreadNorm);

      const P_lb = pointOnRay(P_fb, vpL, wFracL);
      const P_rb = pointOnRay(P_fb, vpR, wFracR);
      const P_lt = verticalRayIntersect(P_lb.x, P_ft, vpL);
      const P_rt = verticalRayIntersect(P_rb.x, P_ft, vpR);
      const P_bt = lineIntersect(P_lt, vpR, P_rt, vpL);
      const P_bb = lineIntersect(P_lb, vpR, P_rb, vpL);

      // 3. Construct Modernist Cube Pavilion resting concentrically on top of the plinth
      const C_fb = bilinearQuad(P_bt, P_rt, P_fb, P_lt, 0.80, 0.80);
      const C_lb = bilinearQuad(P_bt, P_rt, P_fb, P_lt, 0.80, 0.18);
      const C_rb = bilinearQuad(P_bt, P_rt, P_fb, P_lt, 0.18, 0.80);
      const C_bb = lineIntersect(C_lb, vpR, C_rb, vpL);

      const cubeHeight = 162;
      const C_ft = { x: C_fb.x, y: C_fb.y - cubeHeight };
      const C_lt = verticalRayIntersect(C_lb.x, C_ft, vpL);
      const C_rt = verticalRayIntersect(C_rb.x, C_ft, vpR);
      const C_bt = lineIntersect(C_lt, vpR, C_rt, vpL);

      // Subtle architectural roof overhang lip
      const lipHeight = 18;
      const C_fLip = { x: C_ft.x, y: C_ft.y + lipHeight };
      const C_lLip = verticalRayIntersect(C_lb.x, C_fLip, vpL);
      const C_rLip = verticalRayIntersect(C_rb.x, C_fLip, vpR);

      // Optional Construction Rays behind geometry
      if (state.showRays) {
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.30)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        const leftRaySources = [P_fb, P_ft, C_fb, C_ft, C_rb, C_rt];
        const rightRaySources = [P_fb, P_ft, C_fb, C_ft, C_lb, C_lt];
        leftRaySources.forEach((pt) => {
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(vpL.x, vpL.y);
          ctx.stroke();
        });
        rightRaySources.forEach((pt) => {
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(vpR.x, vpR.y);
          ctx.stroke();
        });
        ctx.restore();
      }

      // 4. Cast Ground Shadow of Plinth (soft architectural grounding)
      const shOffset = { x: 42, y: 12 };
      drawPoly(
        ctx,
        [
          P_fb,
          P_rb,
          P_bb,
          { x: P_bb.x + shOffset.x, y: P_bb.y + shOffset.y },
          { x: P_rb.x + shOffset.x, y: P_rb.y + shOffset.y },
          { x: P_fb.x + shOffset.x * 0.55, y: P_fb.y + shOffset.y * 0.55 }
        ],
        "rgba(3, 6, 12, 0.58)",
        null
      );

      // 5. Render Plinth Faces
      const seePlinthTop = hy < P_ft.y - 2;
      if (seePlinthTop) {
        drawPoly(ctx, [P_ft, P_lt, P_bt, P_rt], "#dbe7f6", "rgba(15, 34, 66, 0.45)", 1.2);
        // Subtle cast shadow of cube pavilion onto plinth top surface
        drawPoly(
          ctx,
          [
            C_fb,
            C_rb,
            pointOnRay(C_rb, P_rt, 0.52),
            pointOnRay(C_fb, P_rt, 0.25)
          ],
          "rgba(10, 22, 46, 0.24)",
          null
        );
      }
      drawPoly(ctx, [P_ft, P_lt, P_lb, P_fb], "#9eb4d4", "rgba(243, 247, 253, 0.45)", 1.25);
      drawPoly(ctx, [P_ft, P_rt, P_rb, P_fb], "#455d82", "rgba(243, 247, 253, 0.35)", 1.25);

      // 6. Render Modernist Cube Pavilion
      const seeCubeTop = hy < C_ft.y - 2;
      if (seeCubeTop) {
        drawPoly(ctx, [C_ft, C_lt, C_bt, C_rt], "#eef5ff", "rgba(29, 99, 255, 0.45)", 1.3);
      }

      // Lit left facade
      drawPoly(ctx, [C_ft, C_lt, C_lb, C_fb], "#c9daf0", "rgba(255, 255, 255, 0.65)", 1.4);
      // Shaded right facade
      drawPoly(ctx, [C_ft, C_rt, C_rb, C_fb], "#5a749c", "rgba(255, 255, 255, 0.42)", 1.4);

      // Cornice band accent
      drawPoly(ctx, [C_ft, C_lt, C_lLip, C_fLip], "#e4effc", "rgba(15, 34, 66, 0.28)", 1);
      drawPoly(ctx, [C_ft, C_rt, C_rLip, C_fLip], "#7690b8", "rgba(15, 34, 66, 0.28)", 1);

      // Recessed Architectural Portal on Right Facade (exact perspective subdivision!)
      const d1 = bilinearQuad(C_ft, C_rt, C_rb, C_fb, 0.30, 0.34);
      const d2 = bilinearQuad(C_ft, C_rt, C_rb, C_fb, 0.72, 0.34);
      const d3 = bilinearQuad(C_ft, C_rt, C_rb, C_fb, 0.72, 1.0);
      const d4 = bilinearQuad(C_ft, C_rt, C_rb, C_fb, 0.30, 1.0);
      drawPoly(ctx, [d1, d2, d3, d4], "#142238", "rgba(243, 247, 253, 0.45)", 1.2);

      // Interior recessed ceiling/wall depth slice pointing to VP-L
      const dInnerTop = pointOnRay(d2, vpL, 0.14);
      const dInnerBot = verticalRayIntersect(dInnerTop.x, d3, vpL);
      drawPoly(ctx, [d2, dInnerTop, dInnerBot, d3], "#243a5e", "rgba(56, 189, 248, 0.25)", 1);

      // Clerestory Window Band on Lit Left Facade
      const w1 = bilinearQuad(C_ft, C_lt, C_lb, C_fb, 0.16, 0.26);
      const w2 = bilinearQuad(C_ft, C_lt, C_lb, C_fb, 0.84, 0.26);
      const w3 = bilinearQuad(C_ft, C_lt, C_lb, C_fb, 0.84, 0.46);
      const w4 = bilinearQuad(C_ft, C_lt, C_lb, C_fb, 0.16, 0.46);
      drawPoly(ctx, [w1, w2, w3, w4], "#1e3a66", "rgba(255, 255, 255, 0.55)", 1.2);

      // Highlight Plumb Vertical Spine Rule
      if (state.showRays) {
        ctx.save();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(C_ft.x, C_ft.y);
        ctx.lineTo(C_fb.x, C_fb.y);
        ctx.stroke();
        ctx.restore();
      }

      drawHorizonAndMarkers(hy, [vpL, vpR]);
    }

    function draw1PointScene(hy) {
      const vpX = LOGICAL_W * (0.16 + ((state.spreadPct - 20) / 76) * 0.68);
      const vp = { x: vpX, y: hy, label: "VP" };

      // 1. One-point converging floor grid
      ctx.save();
      ctx.strokeStyle = "rgba(130, 178, 255, 0.15)";
      ctx.lineWidth = 1;
      for (let i = -5; i <= 15; i++) {
        const gx = i * 90;
        ctx.beginPath();
        ctx.moveTo(gx, LOGICAL_H);
        ctx.lineTo(vp.x, vp.y);
        ctx.stroke();
      }
      // Harmonic receding horizontal transversals
      const floorStart = Math.max(hy + 22, 260);
      for (let j = 1; j <= 7; j++) {
        const depthT = Math.pow(j / 7, 1.85);
        const yLine = lerp(hy + 6, LOGICAL_H, depthT);
        if (yLine > hy + 8) {
          ctx.beginPath();
          ctx.moveTo(0, yLine);
          ctx.lineTo(LOGICAL_W, yLine);
          ctx.stroke();
        }
      }
      void floorStart;
      ctx.restore();

      // 2. Plinth Frontal Face (parallel to picture plane!)
      const pW = 360;
      const pH = 44;
      const pX = LOGICAL_W * 0.5 - pW * 0.5;
      const pBotY = lerp(470, 412, (state.horizonPct - 20) / 60);
      const pTopY = pBotY - pH;

      const P_fl = { x: pX, y: pTopY };
      const P_fr = { x: pX + pW, y: pTopY };
      const P_fbr = { x: pX + pW, y: pBotY };
      const P_fbl = { x: pX, y: pBotY };

      const depthP = 0.30;
      const P_bl = pointOnRay(P_fl, vp, depthP);
      const P_br = pointOnRay(P_fr, vp, depthP);
      const P_bbr = pointOnRay(P_fbr, vp, depthP);
      const P_bbl = pointOnRay(P_fbl, vp, depthP);

      // 3. Modernist Pavilion Cube resting on plinth
      const cW = 240;
      const cH = 172;
      const cX = LOGICAL_W * 0.5 - cW * 0.5;
      const cBotY = lerp(P_fl.y, P_bl.y, 0.16);
      const cTopY = cBotY - cH;

      const C_fl = { x: cX, y: cTopY };
      const C_fr = { x: cX + cW, y: cTopY };
      const C_fbr = { x: cX + cW, y: cBotY };
      const C_fbl = { x: cX, y: cBotY };

      const depthC = 0.28;
      const C_bl = pointOnRay(C_fl, vp, depthC);
      const C_br = pointOnRay(C_fr, vp, depthC);
      const C_bbr = pointOnRay(C_fbr, vp, depthC);
      const C_bbl = pointOnRay(C_fbl, vp, depthC);

      // Optional Construction Rays
      if (state.showRays) {
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.32)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        [P_fl, P_fr, P_fbl, P_fbr, C_fl, C_fr, C_fbl, C_fbr].forEach((pt) => {
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(vp.x, vp.y);
          ctx.stroke();
        });
        ctx.restore();
      }

      // Draw plinth visible side/top planes depending on VP position
      if (vp.x < P_fl.x) {
        drawPoly(ctx, [P_fl, P_bl, P_bbl, P_fbl], "#58739c", "rgba(243, 247, 253, 0.35)", 1.2);
      } else if (vp.x > P_fr.x) {
        drawPoly(ctx, [P_fr, P_br, P_bbr, P_fbr], "#465f85", "rgba(243, 247, 253, 0.35)", 1.2);
      }
      if (vp.y < P_fl.y) {
        drawPoly(ctx, [P_fl, P_fr, P_br, P_bl], "#dce8f8", "rgba(15, 34, 66, 0.4)", 1.2);
      }
      drawPoly(ctx, [P_fl, P_fr, P_fbr, P_fbl], "#9ab2d4", "rgba(243, 247, 253, 0.55)", 1.3);

      // Draw pavilion visible side/top/bottom planes
      if (vp.x < C_fl.x) {
        drawPoly(ctx, [C_fl, C_bl, C_bbl, C_fbl], "#6884ad", "rgba(243, 247, 253, 0.4)", 1.3);
      } else if (vp.x > C_fr.x) {
        drawPoly(ctx, [C_fr, C_br, C_bbr, C_fbr], "#526c94", "rgba(243, 247, 253, 0.4)", 1.3);
      }
      if (vp.y < C_fl.y) {
        drawPoly(ctx, [C_fl, C_fr, C_br, C_bl], "#edf4ff", "rgba(29, 99, 255, 0.42)", 1.3);
      }

      // Front parallel face of modernist pavilion
      drawPoly(ctx, [C_fl, C_fr, C_fbr, C_fbl], "#c7d9f2", "rgba(255, 255, 255, 0.7)", 1.5);
      // Top cornice stripe
      drawPoly(ctx, [C_fl, C_fr, { x: C_fr.x, y: C_fr.y + 18 }, { x: C_fl.x, y: C_fl.y + 18 }], "#e4effc", "rgba(15, 34, 66, 0.25)", 1);

      // Frontal Architectural Portal with true 1-point interior tunnel receding to VP!
      const apW = 86;
      const apH = 112;
      const apL = LOGICAL_W * 0.5 - apW * 0.5;
      const apT = C_fbl.y - apH;
      const A_tl = { x: apL, y: apT };
      const A_tr = { x: apL + apW, y: apT };
      const A_br = { x: apL + apW, y: C_fbl.y };
      const A_bl = { x: apL, y: C_fbl.y };

      const I_tl = pointOnRay(A_tl, vp, 0.24);
      const I_tr = pointOnRay(A_tr, vp, 0.24);
      const I_br = pointOnRay(A_br, vp, 0.24);
      const I_bl = pointOnRay(A_bl, vp, 0.24);

      drawPoly(ctx, [A_tl, A_tr, A_br, A_bl], "#0e1a2e", "rgba(255, 255, 255, 0.55)", 1.25);
      // Interior floor, ceiling, walls
      drawPoly(ctx, [A_bl, A_br, I_br, I_bl], "#2d4870", "rgba(56, 189, 248, 0.28)", 1);
      drawPoly(ctx, [A_tl, A_tr, I_tr, I_tl], "#192d4d", "rgba(56, 189, 248, 0.22)", 1);
      drawPoly(ctx, [A_tl, I_tl, I_bl, A_bl], "#22395e", "rgba(56, 189, 248, 0.22)", 1);
      drawPoly(ctx, [A_tr, I_tr, I_br, A_br], "#1a2f50", "rgba(56, 189, 248, 0.22)", 1);
      drawPoly(ctx, [I_tl, I_tr, I_br, I_bl], "#0a1324", "rgba(56, 189, 248, 0.35)", 1);

      drawHorizonAndMarkers(hy, [vp]);
    }

    function updateLesson() {
      const hl = state.horizonPct;
      let viewLabel = "Human Eye-Level";
      let viewMath = "The horizon bisects the structure near standing eye height, giving balanced architectural authority where neither roof nor soffit dominates.";
      if (hl < 38) {
        viewLabel = "Worm's-Eye Monumental";
        viewMath = "The horizon sits near the plinth base so receding roof lines angle sharply downward. Looking upward makes architectural volumes feel towering and heroic.";
      } else if (hl > 58) {
        viewLabel = "Bird's-Eye Overview";
        viewMath = "The horizon rises above the roof slab, exposing both the plinth deck and roof terrace so viewers grasp spatial floorplan layout immediately.";
      }

      if (state.mode === "2pt") {
        const eqMm = Math.round(lerp(22, 85, (state.spreadPct - 20) / 76));
        const lensType = eqMm < 36 ? "Wide-Angle Drama" : eqMm > 64 ? "Telephoto Calm" : "Natural 50mm";
        if (metricMode) metricMode.textContent = "2-Point Perspective";
        if (metricHl) metricHl.textContent = `${hl}% (${viewLabel})`;
        if (metricLens) metricLens.textContent = `~${eqMm}mm ${lensType}`;
        if (lessonText) {
          lessonText.innerHTML = `<strong>Live Geometric Rule (2-Point):</strong> Every vertical pillar stays strictly plumb at 90 degrees while left-facing planes converge to VP-L and right-facing planes converge to VP-R on the Horizon Line (HL = ${hl}%). ${viewMath} At ${state.spreadPct}% VP spread (~${eqMm}mm), ${eqMm < 36 ? "tight vanishing points create dramatic wide-angle corner foreshortening." : "wider vanishing points eliminate corner distortion for serene architectural drafting."}`;
        }
      } else {
        const vpPos = state.spreadPct < 42 ? "Left Offset" : state.spreadPct > 68 ? "Right Offset" : "Central Axis";
        if (metricMode) metricMode.textContent = "1-Point Perspective";
        if (metricHl) metricHl.textContent = `${hl}% (${viewLabel})`;
        if (metricLens) metricLens.textContent = `Single VP (${vpPos})`;
        if (lessonText) {
          lessonText.innerHTML = `<strong>Live Geometric Rule (1-Point):</strong> Front-facing walls remain completely parallel to the picture plane (true horizontal and vertical edges), while every depth line including the interior gallery doorway rushes toward one Vanishing Point (${vpPos}, HL = ${hl}%). ${viewMath}`;
        }
      }
    }

    function render() {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const hy = LOGICAL_H * (state.horizonPct / 100);
      drawBlueprintBackdrop(hy);
      if (state.mode === "2pt") draw2PointScene(hy);
      else draw1PointScene(hy);
      ctx.restore();
      updateLesson();
    }

    function syncControls() {
      if (horizonSlider) horizonSlider.value = String(state.horizonPct);
      if (spreadSlider) spreadSlider.value = String(state.spreadPct);
      if (horizonVal) horizonVal.textContent = `${state.horizonPct}%`;
      if (spreadVal) spreadVal.textContent = `${state.spreadPct}%`;
      if (spreadLabel) {
        spreadLabel.textContent = state.mode === "2pt" ? "Left / Right VP Spread" : "Vanishing Point X Position";
      }
      modeBtns.forEach((btn) => {
        const active = btn.dataset.perspMode === state.mode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
      if (raysBtn) {
        raysBtn.classList.toggle("is-active", state.showRays);
        raysBtn.setAttribute("aria-pressed", state.showRays ? "true" : "false");
      }
    }

    if (horizonSlider) {
      horizonSlider.addEventListener("input", () => {
        state.horizonPct = Number(horizonSlider.value);
        syncControls();
        render();
      });
    }

    if (spreadSlider) {
      spreadSlider.addEventListener("input", () => {
        state.spreadPct = Number(spreadSlider.value);
        syncControls();
        render();
      });
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.perspMode === "1pt" ? "1pt" : "2pt";
        if (state.mode === "1pt" && state.spreadPct > 84) state.spreadPct = 58;
        if (state.mode === "2pt" && state.spreadPct < 45) state.spreadPct = 76;
        syncControls();
        render();
      });
    });

    if (raysBtn) {
      raysBtn.addEventListener("click", () => {
        state.showRays = !state.showRays;
        syncControls();
        render();
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.perspPreset;
        if (p === "worm") {
          state.horizonPct = 24;
          state.spreadPct = state.mode === "2pt" ? 56 : 58;
        } else if (p === "eye") {
          state.horizonPct = 46;
          state.spreadPct = state.mode === "2pt" ? 76 : 58;
        } else if (p === "bird") {
          state.horizonPct = 74;
          state.spreadPct = state.mode === "2pt" ? 84 : 58;
        }
        syncControls();
        render();
      });
    });

    // Direct pointer manipulation on canvas
    function handlePointer(e) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const rx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const ry = clamp((e.clientY - rect.top) / rect.height, 0, 1);
      state.horizonPct = Math.round(clamp(ry * 100, 20, 80));
      if (state.mode === "1pt") {
        state.spreadPct = Math.round(clamp(20 + ((rx - 0.16) / 0.68) * 76, 20, 96));
      } else {
        const distFromCenter = Math.abs(rx - 0.5) * 2;
        state.spreadPct = Math.round(clamp(20 + distFromCenter * 76, 20, 96));
      }
      syncControls();
      render();
    }

    canvas.addEventListener("pointerdown", (e) => {
      state.dragging = true;
      canvas.setPointerCapture(e.pointerId);
      handlePointer(e);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!state.dragging) return;
      handlePointer(e);
    });
    canvas.addEventListener("pointerup", () => { state.dragging = false; });
    canvas.addEventListener("pointercancel", () => { state.dragging = false; });

    syncControls();
    render();
  }

  /* ========================================================================
     STUDIO 2: CHIAROSCURO & VALUE PHYSICS LIGHT STUDIO
     ======================================================================== */
  function initChiaroscuroStudio() {
    const canvas = document.getElementById("chiaroscuro-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const azimuthSlider = document.getElementById("light-azimuth");
    const softnessSlider = document.getElementById("light-softness");
    const azimuthVal = document.getElementById("light-azimuth-val");
    const softnessVal = document.getElementById("light-softness-val");
    const calloutsBtn = document.getElementById("light-callouts-toggle");
    const presetBtns = document.querySelectorAll("[data-light-preset]");
    const valueStripEl = document.getElementById("value-strip");
    const contrastReadout = document.getElementById("light-contrast-readout");
    const lessonEl = document.getElementById("light-lesson-text");
    const zoneItems = document.querySelectorAll("#light-zone-list .light-zone-item");

    const LOGICAL_W = 900;
    const LOGICAL_H = 540;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;

    const SPHERE_CX = 450;
    const SPHERE_CY = 252;
    const SPHERE_R = 124;

    // Offscreen pixel canvas for crisp analytic per-pixel plaster sphere shading
    const sphereBuf = document.createElement("canvas");
    const bufSize = (SPHERE_R + 4) * 2;
    sphereBuf.width = bufSize;
    sphereBuf.height = bufSize;
    const bufCtx = sphereBuf.getContext("2d");

    const state = {
      azimuthDeg: 128,
      softnessPct: 36,
      showCallouts: true,
      selectedStep: -1
    };

    const VALUE_ZONE_MAP = [
      { step: 1, zone: "specular", name: "Specular Highlight" },
      { step: 2, zone: "specular", name: "Direct Light" },
      { step: 3, zone: "halftone", name: "Light Halftone" },
      { step: 4, zone: "halftone", name: "Mid Halftone" },
      { step: 5, zone: "terminator", name: "Terminator Band" },
      { step: 6, zone: "bounce", name: "Reflected Bounce" },
      { step: 7, zone: "bounce", name: "Shadow Lift" },
      { step: 8, zone: "core", name: "Core Shadow" },
      { step: 9, zone: "cast", name: "Deep Occlusion" }
    ];

    function getLightVector() {
      const rad = (state.azimuthDeg * Math.PI) / 180;
      const rawX = Math.cos(rad) * 0.90;
      const rawZ = Math.sin(rad) * 0.88;
      const rawY = 0.50 + 0.14 * Math.max(0, Math.sin(rad));
      const len = Math.hypot(rawX, rawY, rawZ) || 1;
      return { x: rawX / len, y: rawY / len, z: rawZ / len };
    }

    function renderSphereBuffer(L, soft) {
      const img = bufCtx.createImageData(bufSize, bufSize);
      const data = img.data;
      const half = bufSize * 0.5;
      const R = SPHERE_R;

      // Halfway vector H = normalize(L + V), V = (0, 0, 1)
      const hx = L.x;
      const hy = L.y;
      const hz = L.z + 1;
      const hLen = Math.hypot(hx, hy, hz) || 1;
      const Hx = hx / hLen;
      const Hy = hy / hLen;
      const Hz = hz / hLen;

      const wrap = 0.04 + soft * 0.30;
      const specPower = lerp(52, 11, soft);
      const specStrength = lerp(0.42, 0.12, soft);
      const ambientFloor = lerp(0.055, 0.24, soft);
      const coreDepth = lerp(0.11, 0.03, soft);
      const bounceGain = lerp(0.24, 0.30, soft);

      for (let py = 0; py < bufSize; py++) {
        const dy = py - half + 0.5;
        for (let px = 0; px < bufSize; px++) {
          const dx = px - half + 0.5;
          const dist = Math.hypot(dx, dy);
          if (dist > R + 1.2) continue;

          const edgeAlpha = dist <= R - 0.8 ? 1 : clamp((R + 1.0 - dist) / 1.8, 0, 1);
          const nx = dx / R;
          const ny = -dy / R;
          const nzSq = Math.max(0, 1 - nx * nx - ny * ny);
          const nz = Math.sqrt(nzSq);

          const ndotl = nx * L.x + ny * L.y + nz * L.z;
          const wrapped = clamp((ndotl + wrap) / (1 + wrap), 0, 1);
          // Smooth sculpted plaster falloff
          const diffuse = Math.pow(wrapped, lerp(1.18, 0.88, soft));

          // Core shadow trough just behind the geometric terminator (ndotl in -0.35 .. 0.05)
          const coreBell = Math.exp(-Math.pow((ndotl + 0.16) / (0.16 + soft * 0.12), 2));

          // Plinth bounce light illuminating the underside (ny < 0)
          const upwardPlinthGlow = Math.pow(Math.max(0, -ny), 1.35) * (0.45 + 0.55 * (1 - diffuse));
          const rimFill = Math.pow(1 - nz, 2.4) * (L.z < 0 ? 0.55 * clamp(-L.z, 0, 1) : 0.09);

          // Blinn-Phong satin plaster specular highlight
          const ndoth = Math.max(0, nx * Hx + ny * Hy + nz * Hz);
          const spec = Math.pow(ndoth, specPower) * specStrength * clamp((ndotl + 0.15) * 3, 0, 1);

          // Subtle occlusion where sphere kisses the stone plinth at very bottom
          const bottomContact = Math.max(0, -ny - 0.86) / 0.14;
          const contactAO = 1 - bottomContact * 0.52;

          // Combine physically motivated luminance
          let lum = (ambientFloor + diffuse * (0.86 - ambientFloor * 0.65) - coreBell * coreDepth + upwardPlinthGlow * bounceGain + rimFill) * contactAO + spec;

          // Subtle deterministic plaster grain to eliminate 8-bit banding
          const grain = (((px * 73856093) ^ (py * 19349663)) & 255) / 255 - 0.5;
          lum = clamp(lum + grain * 0.012, 0.02, 0.99);

          // Subtle museum color temperature shift: warm mineral sunlit face, cool slate core shadow, warm limestone plinth bounce
          const r = clamp(lum * 255 + diffuse * 6 + upwardPlinthGlow * 8 - coreBell * 8, 6, 254);
          const g = clamp(lum * 255 + diffuse * 4 + upwardPlinthGlow * 5 - coreBell * 3, 8, 254);
          const b = clamp(lum * 255 - diffuse * 2 + coreBell * 12 + rimFill * 28, 12, 255);

          const idx = (py * bufSize + px) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = Math.round(edgeAlpha * 255);
        }
      }

      bufCtx.putImageData(img, 0, 0);
    }

    function drawChamferedPlinthAndCastShadow(L, soft) {
      const topY = SPHERE_CY + SPHERE_R - 8;
      const topFrontY = topY + 62;
      const topBackY = topY - 46;

      // Studio cyclorama backdrop gradient shifting subtly toward the key light
      const bgGrad = ctx.createRadialGradient(
        SPHERE_CX + L.x * 260,
        SPHERE_CY - L.y * 220,
        40,
        SPHERE_CX,
        SPHERE_CY + 40,
        620
      );
      bgGrad.addColorStop(0, soft > 0.6 ? "#222e42" : "#182336");
      bgGrad.addColorStop(0.55, "#0d1524");
      bgGrad.addColorStop(1, "#050912");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Chamfered architectural stone plinth polygons
      const deckTL = { x: 168, y: topBackY };
      const deckTR = { x: 732, y: topBackY };
      const deckBR = { x: 818, y: topFrontY };
      const deckBL = { x: 82, y: topFrontY };

      const bevelBR = { x: 834, y: topFrontY + 18 };
      const bevelBL = { x: 66, y: topFrontY + 18 };
      const riserBR = { x: 834, y: LOGICAL_H };
      const riserBL = { x: 66, y: LOGICAL_H };

      // Top limestone deck gradient responsive to L.x
      const deckGrad = ctx.createLinearGradient(82, topBackY, 818, topFrontY);
      const leftLit = clamp(0.5 - L.x * 0.4, 0.15, 0.85);
      const cA = Math.round(lerp(132, 186, leftLit));
      const cB = Math.round(lerp(132, 186, 1 - leftLit));
      deckGrad.addColorStop(0, `rgb(${cA}, ${cA + 4}, ${cA + 10})`);
      deckGrad.addColorStop(1, `rgb(${cB}, ${cB + 4}, ${cB + 10})`);
      drawPoly(ctx, [deckTL, deckTR, deckBR, deckBL], deckGrad, "rgba(255, 255, 255, 0.22)", 1);

      // Chamfered 45-degree front stone bevel (catches subtle specular rim)
      const bevelLum = Math.round(lerp(90, 148, clamp(0.5 + L.z * 0.45, 0, 1)));
      drawPoly(ctx, [deckBL, deckBR, bevelBR, bevelBL], `rgb(${bevelLum}, ${bevelLum + 4}, ${bevelLum + 10})`, "rgba(255, 255, 255, 0.18)", 1);

      // Vertical front plinth riser
      const riserLum = Math.round(lerp(36, 68, clamp(0.5 + L.z * 0.4, 0, 1)));
      drawPoly(ctx, [bevelBL, bevelBR, riserBR, riserBL], `rgb(${riserLum}, ${riserLum + 5}, ${riserLum + 13})`, null);

      // Projected Cast Shadow clipped cleanly to the top stone deck!
      const contactX = SPHERE_CX;
      const contactY = SPHERE_CY + SPHERE_R - 4;
      const projX = (-L.x / Math.max(0.32, L.y)) * SPHERE_R * 0.92;
      const projY = (L.z / Math.max(0.32, L.y)) * SPHERE_R * 0.26;
      const shadowCenterX = contactX + projX * 0.72;
      const shadowCenterY = contactY + projY * 0.62;
      const shadowLen = Math.hypot(projX, projY);
      const rx = SPHERE_R * 0.96 + shadowLen * 0.56;
      const ry = SPHERE_R * 0.28 + Math.abs(projY) * 0.24;
      const rot = Math.atan2(projY, projX);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(deckTL.x, deckTL.y);
      ctx.lineTo(deckTR.x, deckTR.y);
      ctx.lineTo(deckBR.x, deckBR.y);
      ctx.lineTo(deckBL.x, deckBL.y);
      ctx.closePath();
      ctx.clip();

      // Soft multi-pass penumbra shadow controlled by Softness slider
      const penumbraPasses = 4;
      for (let i = penumbraPasses; i >= 1; i--) {
        const expand = 1 + (i / penumbraPasses) * (0.10 + soft * 0.42);
        const alpha = (lerp(0.28, 0.11, soft) / penumbraPasses) * (penumbraPasses - i + 1.2);
        ctx.save();
        ctx.translate(shadowCenterX, shadowCenterY);
        ctx.rotate(rot);
        ctx.fillStyle = `rgba(5, 9, 18, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx * expand, ry * expand, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Tight deep ambient occlusion contact shadow directly under the sphere
      const aoGrad = ctx.createRadialGradient(contactX, contactY, 4, contactX, contactY, 72);
      aoGrad.addColorStop(0, "rgba(4, 7, 14, 0.92)");
      aoGrad.addColorStop(0.5, "rgba(5, 9, 18, 0.45)");
      aoGrad.addColorStop(1, "rgba(5, 9, 18, 0)");
      ctx.fillStyle = aoGrad;
      ctx.beginPath();
      ctx.ellipse(contactX, contactY, 74, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      return { shadowCenterX, shadowCenterY, contactX, contactY };
    }

    function drawLightCompass(L) {
      const cx = 74;
      const cy = 74;
      const r = 36;
      ctx.save();
      ctx.fillStyle = "rgba(6, 11, 20, 0.72)";
      ctx.strokeStyle = "rgba(196, 224, 255, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Orbit ring
      ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Mini sphere dot
      ctx.fillStyle = "#dbe7f6";
      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx.fill();

      // Key lamp icon on orbit
      const rad = (state.azimuthDeg * Math.PI) / 180;
      const lx = cx + Math.cos(rad) * (r - 6);
      const ly = cy + Math.sin(rad) * (r - 6);
      ctx.strokeStyle = "rgba(251, 191, 36, 0.7)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(lx, ly, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '600 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = "#c4e0ff";
      ctx.textAlign = "center";
      ctx.fillText(`KEY ${state.azimuthDeg} deg`, cx, cy + r + 22);
      void L;
      ctx.restore();
    }

    function drawAnatomyCallouts(L, shadowGeom) {
      if (!state.showCallouts) return;

      // Compute representative 2D points on the sphere for each light physics zone
      const sideSign = L.x <= 0 ? -1 : 1; // -1 when light is on left, +1 when on right
      const specPt = {
        x: SPHERE_CX + L.x * SPHERE_R * 0.56,
        y: SPHERE_CY - L.y * SPHERE_R * 0.56
      };
      const halfPt = {
        x: SPHERE_CX + L.x * SPHERE_R * 0.14,
        y: SPHERE_CY - L.y * SPHERE_R * 0.12
      };
      const termPt = {
        x: SPHERE_CX - L.x * SPHERE_R * 0.28,
        y: SPHERE_CY + L.y * SPHERE_R * 0.16
      };
      const corePt = {
        x: SPHERE_CX - L.x * SPHERE_R * 0.58,
        y: SPHERE_CY + L.y * SPHERE_R * 0.34
      };
      const bouncePt = {
        x: SPHERE_CX - sideSign * SPHERE_R * 0.42,
        y: SPHERE_CY + SPHERE_R * 0.78
      };
      const castPt = {
        x: clamp(shadowGeom.shadowCenterX, 170, 730),
        y: clamp(shadowGeom.shadowCenterY, SPHERE_CY + SPHERE_R - 14, 430)
      };

      const leftCol = 158;
      const rightCol = 742;
      const litCol = sideSign < 0 ? leftCol : rightCol;
      const darkCol = sideSign < 0 ? rightCol : leftCol;

      const selectedZone = state.selectedStep >= 0 ? VALUE_ZONE_MAP[state.selectedStep].zone : null;

      const callouts = [
        { zone: "specular", label: "Specular Highlight", pt: specPt, lx: litCol, ly: 132 },
        { zone: "halftone", label: "Halftone", pt: halfPt, lx: litCol, ly: 214 },
        { zone: "terminator", label: "Terminator", pt: termPt, lx: darkCol, ly: 146 },
        { zone: "core", label: "Core Shadow", pt: corePt, lx: darkCol, ly: 230 },
        { zone: "bounce", label: "Reflected Bounce Light", pt: bouncePt, lx: darkCol, ly: 326 },
        { zone: "cast", label: "Cast Shadow", pt: castPt, lx: castPt.x > SPHERE_CX ? rightCol : leftCol, ly: 438 }
      ];

      ctx.save();
      callouts.forEach((c) => {
        const isHi = selectedZone === c.zone;
        ctx.strokeStyle = isHi ? "#38bdf8" : "rgba(196, 224, 255, 0.56)";
        ctx.lineWidth = isHi ? 2 : 1.1;
        ctx.beginPath();
        ctx.moveTo(c.pt.x, c.pt.y);
        ctx.lineTo(c.lx, c.ly);
        ctx.stroke();

        ctx.fillStyle = isHi ? "#38bdf8" : "#f3f7fd";
        ctx.beginPath();
        ctx.arc(c.pt.x, c.pt.y, isHi ? 4.5 : 3.2, 0, Math.PI * 2);
        ctx.fill();

        drawBadge(ctx, c.lx, c.ly, c.label, isHi ? "#38bdf8" : "rgba(196, 224, 255, 0.42)");
      });
      ctx.restore();
    }

    function updateValueStripAndLesson(L, soft) {
      if (valueStripEl) {
        // Hard spotlight spans full 96% to 5% luminance; soft skylight compresses into 88% to 22%
        const hi = lerp(96, 86, soft);
        const lo = lerp(5, 22, soft);
        const ratio = ((hi / 100 + 0.05) / (lo / 100 + 0.05)).toFixed(1);
        if (contrastReadout) {
          contrastReadout.textContent = `Key Contrast: ${ratio}:1`;
        }

        valueStripEl.innerHTML = VALUE_ZONE_MAP.map((item, idx) => {
          const pct = Math.round(lerp(hi, lo, idx / 8));
          const rgb = Math.round((pct / 100) * 255);
          const ink = pct > 52 ? "#0a1220" : "#f3f7fd";
          const active = idx === state.selectedStep;
          return `
            <button
              type="button"
              class="value-step-btn${active ? " is-active" : ""}"
              data-value-idx="${idx}"
              aria-pressed="${active ? "true" : "false"}"
              title="V${item.step} (${pct}% luminance): ${item.name}"
              style="background:rgb(${rgb},${rgb},${rgb});color:${ink};"
            >
              <span>V${item.step}</span>
              <span class="value-step-pct">${pct}%</span>
            </button>`;
        }).join("");
      }

      const activeZone = state.selectedStep >= 0 ? VALUE_ZONE_MAP[state.selectedStep].zone : "";
      zoneItems.forEach((el) => {
        el.classList.toggle("is-active", el.dataset.zone === activeZone);
      });

      // Describe current studio lighting physics
      let setupName = "Classic Three-Quarter Key Light";
      if (L.z < -0.25) setupName = "Dramatic Chiaroscuro Rim Backlight";
      else if (Math.abs(L.z) <= 0.25) setupName = "High-Contrast Side Split Light";
      else if (L.z > 0.72) setupName = "Frontal Sculptural Key Light";

      const quality = state.softnessPct < 30
        ? "hard focused spotlight with a razor-sharp Terminator and crisp Cast Shadow edges"
        : state.softnessPct > 65
          ? "broad diffused gallery skylight with a wide velvety Terminator roll-off and soft penumbra"
          : "balanced north-window studio light separating light family and shadow family clearly";

      if (lessonEl) {
        const stepNote = state.selectedStep >= 0
          ? ` Inspecting Value V${state.selectedStep + 1} (${VALUE_ZONE_MAP[state.selectedStep].name}).`
          : "";
        lessonEl.innerHTML = `<strong>${setupName} (${state.azimuthDeg} deg):</strong> Acting like a ${quality}. Notice how the <strong>Core Shadow</strong> sits slightly darker than the lower rim because <strong>Reflected Bounce Light</strong> rebounds off the bright chamfered stone plinth underneath.${stepNote}`;
      }
    }

    function render() {
      const L = getLightVector();
      const soft = (state.softnessPct - 10) / 90;

      renderSphereBuffer(L, soft);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const shadowGeom = drawChamferedPlinthAndCastShadow(L, soft);
      ctx.drawImage(sphereBuf, SPHERE_CX - bufSize * 0.5, SPHERE_CY - bufSize * 0.5);
      drawLightCompass(L);
      drawAnatomyCallouts(L, shadowGeom);
      ctx.restore();

      updateValueStripAndLesson(L, soft);
    }

    function syncControls() {
      if (azimuthSlider) azimuthSlider.value = String(state.azimuthDeg);
      if (softnessSlider) softnessSlider.value = String(state.softnessPct);
      if (azimuthVal) azimuthVal.textContent = `${state.azimuthDeg} deg`;
      if (softnessVal) {
        const tag = state.softnessPct < 30 ? "Hard" : state.softnessPct > 65 ? "Diffused" : "Soft";
        softnessVal.textContent = `${state.softnessPct}% ${tag}`;
      }
      if (calloutsBtn) {
        calloutsBtn.classList.toggle("is-active", state.showCallouts);
        calloutsBtn.setAttribute("aria-pressed", state.showCallouts ? "true" : "false");
      }
    }

    if (azimuthSlider) {
      azimuthSlider.addEventListener("input", () => {
        state.azimuthDeg = Number(azimuthSlider.value);
        syncControls();
        render();
      });
    }

    if (softnessSlider) {
      softnessSlider.addEventListener("input", () => {
        state.softnessPct = Number(softnessSlider.value);
        syncControls();
        render();
      });
    }

    if (calloutsBtn) {
      calloutsBtn.addEventListener("click", () => {
        state.showCallouts = !state.showCallouts;
        syncControls();
        render();
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.lightPreset;
        if (p === "classic") { state.azimuthDeg = 128; state.softnessPct = 36; }
        else if (p === "split") { state.azimuthDeg = 180; state.softnessPct = 24; }
        else if (p === "rim") { state.azimuthDeg = 265; state.softnessPct = 22; }
        else if (p === "right") { state.azimuthDeg = 48; state.softnessPct = 42; }
        syncControls();
        render();
      });
    });

    if (valueStripEl) {
      valueStripEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-value-idx]");
        if (!btn) return;
        const idx = Number(btn.dataset.valueIdx);
        state.selectedStep = state.selectedStep === idx ? -1 : idx;
        render();
      });
    }

    syncControls();
    render();
  }

  /* ========================================================================
     STUDIO 3: COMPOSITION & ARCHITECTURAL FRAMING OVERLAY LAB
     ======================================================================== */
  function initCompositionStudio() {
    const imgEl = document.getElementById("comp-photo");
    const svgEl = document.getElementById("comp-overlay-svg");
    if (!imgEl || !svgEl) return;

    const sceneBtns = document.querySelectorAll("[data-comp-scene]");
    const overlayBtns = document.querySelectorAll("[data-comp-overlay]");
    const opacitySlider = document.getElementById("comp-opacity");
    const opacityVal = document.getElementById("comp-opacity-val");
    const flipHBtn = document.getElementById("comp-flip-h");
    const flipVBtn = document.getElementById("comp-flip-v");

    const metricGrid = document.getElementById("comp-metric-grid");
    const metricRatio = document.getElementById("comp-metric-ratio");
    const metricScene = document.getElementById("comp-metric-scene");
    const lessonEl = document.getElementById("comp-lesson-text");

    const SCENES = {
      brutalism: {
        src: "assets/plinta/era-architecture-brutalism.jpg",
        label: "Brutalist Concrete",
        alt: "Architectural study of brutalist raw concrete volumes, cantilevers, and deep shadow planes",
        insight: "Strong concrete cantilevers and deep rectilinear bays naturally lock onto primary grid divisions and bold diagonal sightlines."
      },
      ma: {
        src: "assets/plinta/era-japanese-ma.jpg",
        label: "Japanese Ma",
        alt: "Minimalist Japanese architectural pavilion space demonstrating quiet negative space and timber proportion",
        insight: "Deliberate empty architectural intervals (Ma) balance one focal mass against calm open space along golden-ratio proportions."
      },
      drafting: {
        src: "assets/plinta/studio-sketch-drafting.jpg",
        label: "Sketch Drafting",
        alt: "Architectural drafting desk with precision rulers, technical drawings, and clean daylight shadows",
        insight: "Drafting instruments and technical elevations anchor eye movement cleanly along leading diagonals and disciplined modular columns."
      }
    };

    const OVERLAYS = {
      thirds: {
        name: "Rule of Thirds",
        ratio: "1 : 3 Power Points",
        lesson: "Dividing width and height into equal thirds places 4 natural power intersections off-center. In web UI, anchoring a hero headline or primary product shot on the left or right third feels far more editorial than timid dead-center stacking."
      },
      golden: {
        name: "Golden Spiral (Phi 1.618)",
        ratio: "Phi 1 : 1.618",
        lesson: "Successive Golden Rectangles subdivide by Phi (1.618) into a logarithmic arc that draws the viewer smoothly into the focal eye. Flip horizontally or vertically to test left-weighted vs right-weighted hero photography."
      },
      symmetry: {
        name: "Dynamic Symmetry Diagonals",
        ratio: "Baroque + Reciprocals",
        lesson: "Jay Hambidge's Dynamic Symmetry pairs corner-to-corner diagonals with exact 90-degree reciprocal lines. Renaissance painters and architectural photographers align edges and shadows parallel to these vectors for dynamic kinetic tension."
      },
      swiss: {
        name: "Swiss 12-Col Grid",
        ratio: "12 Cols / 24px Gutters",
        lesson: "Josef Muller-Brockmann's modular 12-column grid divides cleanly by 2, 3, 4, and 6. Locking image crops, headlines, and metadata edges onto the exact same vertical column rails eliminates visual drift across responsive viewports."
      }
    };

    const state = {
      scene: "brutalism",
      overlay: "thirds",
      opacity: 85,
      flipH: false,
      flipV: false
    };

    function buildGoldenSpiralSvg() {
      // Exact recursive golden rectangle subdivision inside 1600 x 1000 (1.600 ~= Phi 1.618)
      const W = 1600;
      const H = 1000;
      let x = 0;
      let y = 0;
      let w = W;
      let h = H;
      const rects = [];
      const arcs = [];

      // 7 recursive squares alternating left, top, right, bottom
      for (let i = 0; i < 7; i++) {
        const dir = i % 4;
        if (dir === 0) {
          // Square on left of size h x h
          const s = Math.min(w, h);
          rects.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" />`);
          // Quarter arc from bottom-left (x, y+s) to top-right (x+s, y), center at (x+s, y+s)
          arcs.push(`M ${x.toFixed(1)} ${(y + s).toFixed(1)} A ${s.toFixed(1)} ${s.toFixed(1)} 0 0 1 ${(x + s).toFixed(1)} ${y.toFixed(1)}`);
          x += s;
          w -= s;
        } else if (dir === 1) {
          // Square on top of size w x w
          const s = Math.min(w, h);
          rects.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" />`);
          // Quarter arc from top-left (x, y) to bottom-right (x+s, y+s)
          arcs.push(`M ${x.toFixed(1)} ${y.toFixed(1)} A ${s.toFixed(1)} ${s.toFixed(1)} 0 0 1 ${(x + s).toFixed(1)} ${(y + s).toFixed(1)}`);
          y += s;
          h -= s;
        } else if (dir === 2) {
          // Square on right of size h x h
          const s = Math.min(w, h);
          const sx = x + w - s;
          rects.push(`<rect x="${sx.toFixed(1)}" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" />`);
          // Quarter arc from top-right (sx+s, y) to bottom-left (sx, y+s)
          arcs.push(`M ${(sx + s).toFixed(1)} ${y.toFixed(1)} A ${s.toFixed(1)} ${s.toFixed(1)} 0 0 1 ${sx.toFixed(1)} ${(y + s).toFixed(1)}`);
          w -= s;
        } else {
          // Square on bottom of size w x w
          const s = Math.min(w, h);
          const sy = y + h - s;
          rects.push(`<rect x="${x.toFixed(1)}" y="${sy.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" />`);
          // Quarter arc from bottom-right (x+s, sy+s) to top-left (x, sy)
          arcs.push(`M ${(x + s).toFixed(1)} ${(sy + s).toFixed(1)} A ${s.toFixed(1)} ${s.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${sy.toFixed(1)}`);
          h -= s;
        }
      }

      const eyeX = x + w * 0.5;
      const eyeY = y + h * 0.5;

      return `
        <g fill="none" stroke="#f8fafc" stroke-opacity="0.65" stroke-width="2">${rects.join("")}</g>
        <path d="${arcs.join(" ")}" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="${eyeX.toFixed(1)}" cy="${eyeY.toFixed(1)}" r="16" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="${eyeX.toFixed(1)}" cy="${eyeY.toFixed(1)}" r="5" fill="#ffffff"/>
      `;
    }

    function buildOverlayMarkup(type) {
      if (type === "thirds") {
        const x1 = (1600 / 3).toFixed(1);
        const x2 = ((1600 * 2) / 3).toFixed(1);
        const y1 = (1000 / 3).toFixed(1);
        const y2 = ((1000 * 2) / 3).toFixed(1);
        const pts = [[x1, y1], [x2, y1], [x1, y2], [x2, y2]];
        return `
          <g stroke="#ffffff" stroke-opacity="0.88" stroke-width="2.2">
            <line x1="${x1}" y1="0" x2="${x1}" y2="1000"/>
            <line x1="${x2}" y1="0" x2="${x2}" y2="1000"/>
            <line x1="0" y1="${y1}" x2="1600" y2="${y1}"/>
            <line x1="0" y1="${y2}" x2="1600" y2="${y2}"/>
          </g>
          <g fill="rgba(56,189,248,0.26)" stroke="#38bdf8" stroke-width="3">
            ${pts.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="18"/><circle cx="${cx}" cy="${cy}" r="4.5" fill="#ffffff" stroke="none"/>`).join("")}
          </g>
        `;
      }

      if (type === "golden") {
        return buildGoldenSpiralSvg();
      }

      if (type === "symmetry") {
        // 1600 x 1000 exact diagonals + perpendicular reciprocals (x = 1000^2 / 1600 = 625)
        // Reciprocal foot along top/bottom edge is at x = 625 and x = 1600 - 625 = 975
        return `
          <g stroke="#ffffff" stroke-opacity="0.82" stroke-width="2.2">
            <line x1="0" y1="1000" x2="1600" y2="0"/>
            <line x1="0" y1="0" x2="1600" y2="1000"/>
          </g>
          <g stroke="#38bdf8" stroke-opacity="0.92" stroke-width="2.4" stroke-dasharray="10 7">
            <line x1="0" y1="0" x2="625" y2="1000"/>
            <line x1="1600" y1="1000" x2="975" y2="0"/>
            <line x1="1600" y1="0" x2="975" y2="1000"/>
            <line x1="0" y1="1000" x2="625" y2="0"/>
          </g>
          <g fill="rgba(29,99,255,0.34)" stroke="#ffffff" stroke-width="2.5">
            <circle cx="449.4" cy="719.1" r="14"/>
            <circle cx="1150.6" cy="280.9" r="14"/>
            <circle cx="449.4" cy="280.9" r="14"/>
            <circle cx="1150.6" cy="719.1" r="14"/>
          </g>
        `;
      }

      // Swiss 12-Col Grid with outer margins, 12 columns, gutters, and horizontal modular bands
      const margin = 72;
      const gutter = 20;
      const cols = 12;
      const colW = (1600 - margin * 2 - gutter * (cols - 1)) / cols;
      const colRects = [];
      for (let i = 0; i < cols; i++) {
        const cx = margin + i * (colW + gutter);
        colRects.push(`<rect x="${cx.toFixed(1)}" y="0" width="${colW.toFixed(1)}" height="1000" fill="rgba(56,189,248,0.16)" stroke="rgba(56,189,248,0.68)" stroke-width="1.5"/>`);
      }
      const rows = [140, 320, 500, 680, 860];
      const rowLines = rows.map((ry) => `<line x1="0" y1="${ry}" x2="1600" y2="${ry}" stroke="rgba(255,255,255,0.45)" stroke-width="1.4" stroke-dasharray="6 6"/>`).join("");
      return `${colRects.join("")}${rowLines}`;
    }

    function render() {
      const sceneObj = SCENES[state.scene] || SCENES.brutalism;
      const overlayObj = OVERLAYS[state.overlay] || OVERLAYS.thirds;

      if (imgEl.getAttribute("src") !== sceneObj.src) {
        imgEl.setAttribute("src", sceneObj.src);
        imgEl.setAttribute("alt", sceneObj.alt);
      }

      const sx = state.flipH ? -1 : 1;
      const sy = state.flipV ? -1 : 1;
      const tx = state.flipH ? 1600 : 0;
      const ty = state.flipV ? 1000 : 0;

      svgEl.style.opacity = String(state.opacity / 100);
      svgEl.innerHTML = `<g transform="translate(${tx} ${ty}) scale(${sx} ${sy})">${buildOverlayMarkup(state.overlay)}</g>`;

      if (metricGrid) metricGrid.textContent = overlayObj.name;
      if (metricRatio) metricRatio.textContent = overlayObj.ratio;
      if (metricScene) metricScene.textContent = sceneObj.label;
      if (lessonEl) {
        lessonEl.innerHTML = `<strong>${overlayObj.name} + ${sceneObj.label}:</strong> ${overlayObj.lesson} ${sceneObj.insight}`;
      }

      sceneBtns.forEach((b) => {
        const on = b.dataset.compScene === state.scene;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      overlayBtns.forEach((b) => {
        const on = b.dataset.compOverlay === state.overlay;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (flipHBtn) {
        flipHBtn.classList.toggle("is-active", state.flipH);
        flipHBtn.setAttribute("aria-pressed", state.flipH ? "true" : "false");
      }
      if (flipVBtn) {
        flipVBtn.classList.toggle("is-active", state.flipV);
        flipVBtn.setAttribute("aria-pressed", state.flipV ? "true" : "false");
      }
      if (opacityVal) opacityVal.textContent = `${state.opacity}%`;
    }

    sceneBtns.forEach((b) => {
      b.addEventListener("click", () => {
        state.scene = b.dataset.compScene;
        render();
      });
    });

    overlayBtns.forEach((b) => {
      b.addEventListener("click", () => {
        state.overlay = b.dataset.compOverlay;
        render();
      });
    });

    if (opacitySlider) {
      opacitySlider.addEventListener("input", () => {
        state.opacity = Number(opacitySlider.value);
        render();
      });
    }

    if (flipHBtn) {
      flipHBtn.addEventListener("click", () => {
        state.flipH = !state.flipH;
        render();
      });
    }

    if (flipVBtn) {
      flipVBtn.addEventListener("click", () => {
        state.flipV = !state.flipV;
        render();
      });
    }

    render();
  }

  /* ========================================================================
     SECTION 2: INTERACTIVE DESIGN & ARCHITECTURE HISTORY TIMELINE (13 ERAS)
     ======================================================================== */
  function initHistoryTimeline() {
    const timelineEl = document.getElementById("era-timeline");
    const eras = Array.isArray(window.CRAFT_DESIGN_HISTORY) ? window.CRAFT_DESIGN_HISTORY : [];
    if (!timelineEl || !eras.length) return;

    const searchInput = document.getElementById("history-search");
    const countEl = document.getElementById("history-count");
    const filterBtns = document.querySelectorAll(".filter-btn[data-era-domain]");

    const DOMAIN_LABELS = {
      architecture: "Architecture",
      graphic: "Graphic & Type",
      art: "Art & Craft",
      industrial: "Industrial",
      digital: "Digital & Spatial"
    };

    let activeDomain = "all";
    let query = "";

    function matchesDomain(era, filterVal) {
      if (filterVal === "all") return true;
      if (filterVal === "industrial-digital") {
        return era.domain === "industrial" || era.domain === "digital";
      }
      return era.domain === filterVal;
    }

    function render() {
      const q = query.trim().toLowerCase();
      const filtered = eras.filter((era) => {
        if (!matchesDomain(era, activeDomain)) return false;
        if (!q) return true;
        const haystack = [
          era.name,
          era.era,
          era.origin,
          era.domain,
          era.eli5,
          era.birthStory,
          era.modernUiLesson,
          era.visualDna && era.visualDna.geometry,
          era.visualDna && era.visualDna.typography,
          era.visualDna && era.visualDna.materials,
          Array.isArray(era.keyRules) ? era.keyRules.join(" ") : ""
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });

      if (countEl) countEl.textContent = `${filtered.length} / ${eras.length}`;

      if (!filtered.length) {
        timelineEl.innerHTML = `<div class="empty-state">No historical design movement matched "${escapeHtml(query)}". Try searching for Bauhaus, Zurich, concrete, serif, or Rams.</div>`;
        return;
      }

      timelineEl.innerHTML = filtered
        .map((era) => {
          const globalIndex = eras.indexOf(era) + 1;
          const idxNum = String(globalIndex).padStart(2, "0");
          const imgSrc = normalizeEraImage(era.image);
          const domainLabel = DOMAIN_LABELS[era.domain] || era.domain;
          const palette = (era.visualDna && Array.isArray(era.visualDna.palette)) ? era.visualDna.palette : [];
          const rules = Array.isArray(era.keyRules) ? era.keyRules : [];

          return `
            <article class="era-card" id="${escapeHtml(era.id)}">
              <div class="era-visual-col">
                <img
                  src="${escapeHtml(imgSrc)}"
                  alt="${escapeHtml(era.name)} architectural and material craft study (${escapeHtml(era.origin)})"
                  width="800"
                  height="600"
                  loading="lazy"
                  decoding="async"
                >
                <div class="era-visual-badge">
                  <span class="era-badge-years">${escapeHtml(era.era)}</span>
                  <span class="era-badge-sep" aria-hidden="true">|</span>
                  <span>${escapeHtml(era.origin)}</span>
                </div>
              </div>

              <div class="era-body">
                <div class="era-header-row">
                  <span class="era-index-tag">MOVEMENT ${idxNum} / ${String(eras.length).padStart(2, "0")}</span>
                  <span class="era-domain-pill">${escapeHtml(domainLabel)}</span>
                </div>

                <h3 class="era-title">${escapeHtml(era.name)}</h3>

                <p class="term-eli5"><strong>3-SECOND ELI5:</strong> ${escapeHtml(era.eli5)}</p>

                <p class="era-story">${escapeHtml(era.birthStory)}</p>

                <div>
                  <span class="studio-sub-label">Color DNA Swatches (1-Click Copy HEX)</span>
                  <div class="era-swatches">
                    ${palette
                      .map(
                        (hex) => `
                        <button type="button" class="era-swatch" data-copy-hex="${escapeHtml(hex)}" aria-label="Copy color ${escapeHtml(hex)}">
                          <span class="era-swatch-dot" style="background:${escapeHtml(hex)};" aria-hidden="true"></span>
                          <span class="era-swatch-code">${escapeHtml(hex)}</span>
                        </button>`
                      )
                      .join("")}
                  </div>
                </div>

                <div class="era-dna-grid">
                  <div class="era-dna-cell">
                    <strong>Geometry</strong>
                    <span>${escapeHtml(era.visualDna && era.visualDna.geometry)}</span>
                  </div>
                  <div class="era-dna-cell">
                    <strong>Typography</strong>
                    <span>${escapeHtml(era.visualDna && era.visualDna.typography)}</span>
                  </div>
                  <div class="era-dna-cell">
                    <strong>Materials</strong>
                    <span>${escapeHtml(era.visualDna && era.visualDna.materials)}</span>
                  </div>
                </div>

                <div class="era-rules-block">
                  <span class="studio-sub-label">Core Craft Rules</span>
                  <ul class="era-rules-list">
                    ${rules.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
                  </ul>
                </div>

                <div class="era-modern-box">
                  <strong>Modern UI Translation</strong>
                  <span>${escapeHtml(era.modernUiLesson)}</span>
                </div>

                <div class="era-prompt-footer">
                  <button type="button" class="copy-prompt-btn" data-copy-era-prompt="${escapeHtml(era.id)}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                    <span>Copy Art-Direction AI Prompt</span>
                  </button>

                  <details class="era-prompt-preview">
                    <summary>Inspect AI Art-Direction Prompt</summary>
                    <pre>${escapeHtml(era.aiPromptSnippet)}</pre>
                  </details>
                </div>
              </div>
            </article>`;
        })
        .join("");
    }

    timelineEl.addEventListener("click", async (e) => {
      const swatchBtn = e.target.closest("[data-copy-hex]");
      if (swatchBtn) {
        const hex = swatchBtn.dataset.copyHex;
        await copyTextSafe(hex);
        const codeEl = swatchBtn.querySelector(".era-swatch-code");
        const prev = codeEl ? codeEl.textContent : hex;
        swatchBtn.classList.add("is-copied");
        if (codeEl) codeEl.textContent = "Copied!";
        showToast(`Copied HEX ${hex}`);
        setTimeout(() => {
          swatchBtn.classList.remove("is-copied");
          if (codeEl) codeEl.textContent = prev;
        }, 1400);
        return;
      }

      const promptBtn = e.target.closest("[data-copy-era-prompt]");
      if (promptBtn) {
        const id = promptBtn.dataset.copyEraPrompt;
        const era = eras.find((item) => item.id === id);
        if (!era || !era.aiPromptSnippet) return;
        await copyTextSafe(era.aiPromptSnippet);
        const label = promptBtn.querySelector("span");
        const prev = label ? label.textContent : "Copy Art-Direction AI Prompt";
        promptBtn.classList.add("is-copied");
        if (label) label.textContent = "Copied Art-Direction Prompt!";
        showToast(`Copied ${era.name} AI Prompt`);
        setTimeout(() => {
          promptBtn.classList.remove("is-copied");
          if (label) label.textContent = prev;
        }, 1800);
      }
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDomain = btn.dataset.eraDomain || "all";
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        render();
      });
    }

    render();

    // Smoothly highlight deep-linked movement if navigated via hash (e.g. history.html#bauhaus)
    function focusHashEra() {
      const hashId = (window.location.hash || "").replace(/^#/, "");
      if (!hashId) return;
      const target = document.getElementById(hashId);
      if (target && target.classList.contains("era-card")) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        target.classList.add("is-target-flash");
        setTimeout(() => target.classList.remove("is-target-flash"), 1600);
      }
    }
    window.addEventListener("hashchange", focusHashEra);
    if (window.location.hash) {
      requestAnimationFrame(focusHashEra);
    }
  }

  /* ========================================================================
     SECTION 3: VITRUVIAN TRIAD & DIETER RAMS' 10 PRINCIPLES
     ======================================================================== */
  function initTimelessFoundations() {
    const vitEl = document.getElementById("vitruvius-grid");
    const ramsEl = document.getElementById("rams-grid");

    if (vitEl && Array.isArray(window.CRAFT_VITRUVIUS)) {
      vitEl.innerHTML = window.CRAFT_VITRUVIUS.map((pillar, idx) => {
        const signals = Array.isArray(pillar.modernSignals) ? pillar.modernSignals : [];
        return `
          <article class="vitruvius-card" id="${escapeHtml(pillar.id)}">
            <div>
              <span class="era-index-tag">PILLAR 0${idx + 1}</span>
              <h4 class="vitruvius-latin">${escapeHtml(pillar.latin)}</h4>
              <p class="vitruvius-eng">${escapeHtml(pillar.english)}</p>
            </div>
            <p class="vitruvius-copy">${escapeHtml(pillar.romanOrigin)}</p>
            <p class="term-eli5"><strong>3-SECOND ELI5:</strong> ${escapeHtml(pillar.eli5)}</p>
            <div class="era-modern-box">
              <strong>Modern Code &amp; UI Mapping</strong>
              <span>${escapeHtml(pillar.digitalCraft)}</span>
            </div>
            <ul class="vitruvius-signals">
              ${signals.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
            </ul>
          </article>`;
      }).join("");
    }

    if (ramsEl && Array.isArray(window.CRAFT_RAMS_PRINCIPLES)) {
      ramsEl.innerHTML = window.CRAFT_RAMS_PRINCIPLES.map((item) => `
        <article class="rams-card" id="${escapeHtml(item.id)}">
          <div class="rams-card-head">
            <span class="rams-num">${escapeHtml(item.number)}</span>
            <h4 class="rams-title">${escapeHtml(item.title)}</h4>
          </div>
          <p class="rams-summary">${escapeHtml(item.summary)}</p>
          <p class="rams-digital">
            <strong>Digital Product Craft</strong>
            ${escapeHtml(item.digitalCraft)}
          </p>
          <p class="rams-check"><strong>Audit Question:</strong> ${escapeHtml(item.checkQuestion)}</p>
        </article>`).join("");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPerspectiveStudio();
    initChiaroscuroStudio();
    initCompositionStudio();
    initHistoryTimeline();
    initTimelessFoundations();
  });
})();
