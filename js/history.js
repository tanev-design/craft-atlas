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

    /* ======================================================================
       TRUE 3D ARCHITECTURAL TILT-SHIFT PINHOLE CAMERA PERSPECTIVE ENGINE
       Guaranteed mathematically exact convergence to VP / VP-L / VP-R,
       100% plumb verticals, backface culling, and painter's depth sorting.
       ====================================================================== */
    function makeCamera(hy, mode, spreadNorm) {
      const cx = LOGICAL_W * 0.5;
      // Camera height controls Horizon Line cleanly: HL 20% = high bird's-eye, HL 80% = low worm's-eye
      const camY = lerp(4.65, 0.32, (state.horizonPct - 20) / 60);

      if (mode === "2pt") {
        // Focal length controls VP spread smoothly (dramatic wide 28mm -> serene telephoto 85mm)
        const focal = lerp(310, 740, spreadNorm);
        const yaw = 0.64; // ~36.7 deg corner rotation
        const dist = lerp(5.4, 9.6, spreadNorm);
        const camX = -Math.sin(yaw) * dist;
        const camZ = -Math.cos(yaw) * dist;
        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);

        const toCam = (p) => {
          const dx = p.x - camX;
          const dy = p.y - camY;
          const dz = p.z - camZ;
          return {
            x: dx * cosY - dz * sinY,
            y: dy,
            z: dx * sinY + dz * cosY
          };
        };

        const project = (p) => {
          const c = toCam(p);
          const z = Math.max(0.25, c.z);
          return {
            x: cx + (focal * c.x) / z,
            y: hy - (focal * c.y) / z,
            z
          };
        };

        // Exact mathematical Vanishing Points along World +X and World +Z axes!
        const vpL = { x: cx + (focal * (-sinY)) / cosY, y: hy, label: "VP-L" };
        const vpR = { x: cx + (focal * cosY) / sinY, y: hy, label: "VP-R" };
        return { camPos: { x: camX, y: camY, z: camZ }, project, vps: [vpL, vpR], focal, mode };
      }

      // 1-Point Mode: Camera faces straight along +Z; principal X shifts VP across canvas
      const vpX = LOGICAL_W * lerp(0.18, 0.82, spreadNorm);
      const focal = 560;
      const camX = 0;
      const camZ = -7.6;

      const project = (p) => {
        const dx = p.x - camX;
        const dy = p.y - camY;
        const z = Math.max(0.25, p.z - camZ);
        return {
          x: vpX + (focal * (dx - (vpX - cx) * (z / focal) * 0.45)) / z,
          y: hy - (focal * dy) / z,
          z
        };
      };

      // True 1-point shift-lens projection: front faces parallel to screen, ALL +Z lines meet EXACTLY at (vpX, hy)!
      const project1Pt = (p) => {
        const z = Math.max(0.25, p.z - camZ);
        const zRef = 7.6;
        const s = zRef / z;
        const frontX = cx + (focal / zRef) * p.x;
        const frontY = hy - (focal / zRef) * (p.y - camY);
        return {
          x: vpX + (frontX - vpX) * s,
          y: hy + (frontY - hy) * s,
          z
        };
      };

      void project;
      const vp = { x: vpX, y: hy, label: "VP" };
      return { camPos: { x: (vpX - cx) / 140, y: camY, z: camZ }, project: project1Pt, vps: [vp], focal, mode };
    }

    function buildBoxFaces(x0, y0, z0, x1, y1, z1, palette, layerOrder) {
      const v = [
        { x: x0, y: y0, z: z0 }, // 0: L-B-F
        { x: x1, y: y0, z: z0 }, // 1: R-B-F
        { x: x1, y: y1, z: z0 }, // 2: R-T-F
        { x: x0, y: y1, z: z0 }, // 3: L-T-F
        { x: x0, y: y0, z: z1 }, // 4: L-B-Bk
        { x: x1, y: y0, z: z1 }, // 5: R-B-Bk
        { x: x1, y: y1, z: z1 }, // 6: R-T-Bk
        { x: x0, y: y1, z: z1 }  // 7: L-T-Bk
      ];
      return [
        { pts: [v[3], v[2], v[6], v[7]], n: { x: 0, y: 1, z: 0 }, fill: palette.top, stroke: palette.stroke, layer: layerOrder, name: "top" },
        { pts: [v[0], v[4], v[5], v[1]], n: { x: 0, y: -1, z: 0 }, fill: palette.bottom, stroke: palette.stroke, layer: layerOrder, name: "bottom" },
        { pts: [v[0], v[1], v[2], v[3]], n: { x: 0, y: 0, z: -1 }, fill: palette.front, stroke: palette.stroke, layer: layerOrder, name: "front" },
        { pts: [v[5], v[4], v[7], v[6]], n: { x: 0, y: 0, z: 1 }, fill: palette.back, stroke: palette.stroke, layer: layerOrder, name: "back" },
        { pts: [v[4], v[0], v[3], v[7]], n: { x: -1, y: 0, z: 0 }, fill: palette.left, stroke: palette.stroke, layer: layerOrder, name: "left" },
        { pts: [v[1], v[5], v[6], v[2]], n: { x: 1, y: 0, z: 0 }, fill: palette.right, stroke: palette.stroke, layer: layerOrder, name: "right" }
      ];
    }

    function drawArchitecturalScene(hy) {
      const spreadNorm = (state.spreadPct - 20) / 76; // 0 .. 1
      const cam = makeCamera(hy, state.mode, spreadNorm);
      const P = cam.project;

      // 1. Exact 3D Perspective Ground Grid (y = 0)
      ctx.save();
      ctx.strokeStyle = "rgba(130, 178, 255, 0.14)";
      ctx.lineWidth = 1;
      const gMin = -5;
      const gMax = 5;
      for (let i = gMin; i <= gMax; i++) {
        const a1 = P({ x: i, y: 0, z: gMin });
        const a2 = P({ x: i, y: 0, z: gMax });
        ctx.beginPath();
        ctx.moveTo(a1.x, a1.y);
        ctx.lineTo(a2.x, a2.y);
        ctx.stroke();

        const b1 = P({ x: gMin, y: 0, z: i });
        const b2 = P({ x: gMax, y: 0, z: i });
        ctx.beginPath();
        ctx.moveTo(b1.x, b1.y);
        ctx.lineTo(b2.x, b2.y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Soft Ground Contact Shadow beneath Plinth (y = 0)
      const shPts = [
        P({ x: -2.05, y: 0, z: -1.65 }),
        P({ x: 2.35, y: 0, z: -1.35 }),
        P({ x: 2.45, y: 0, z: 1.95 }),
        P({ x: -1.75, y: 0, z: 1.95 })
      ];
      drawPoly(ctx, shPts, "rgba(2, 6, 14, 0.56)", null);

      // 3. Optional Mathematical Construction Rays to exact Vanishing Points
      if (state.showRays) {
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        const keyCorners = [
          { x: -2.0, y: 0.0, z: -1.6 },
          { x: -2.0, y: 0.44, z: -1.6 },
          { x: 2.0, y: 0.44, z: -1.6 },
          { x: -1.35, y: 0.44, z: -1.1 },
          { x: -1.35, y: 2.28, z: -1.1 },
          { x: 1.35, y: 2.28, z: -1.1 },
          { x: -1.48, y: 2.48, z: -1.22 },
          { x: 1.48, y: 2.48, z: -1.22 }
        ].map(P);
        cam.vps.forEach((vp) => {
          keyCorners.forEach((pt) => {
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(vp.x, vp.y);
            ctx.stroke();
          });
        });
        ctx.restore();
      }

      // 4. True 3D Solid Volumes (Plinth -> Pavilion Core -> Cantilevered Cornice Roof)
      const plinthFaces = buildBoxFaces(
        -2.0, 0.0, -1.6,
        2.0, 0.44, 1.6,
        {
          top: "#dce8f8",
          bottom: "#23344f",
          front: "#adc4e2",
          back: "#4a648a",
          left: "#637fa8",
          right: "#4f6a91",
          stroke: "rgba(243, 247, 253, 0.42)"
        },
        1
      );

      const pavilionFaces = buildBoxFaces(
        -1.35, 0.44, -1.1,
        1.35, 2.28, 1.1,
        {
          top: "#e6f0fc",
          bottom: "#1d2d45",
          front: "#c8daf2",
          back: "#4c678f",
          left: "#6784ad",
          right: "#526f99",
          stroke: "rgba(255, 255, 255, 0.56)"
        },
        2
      );

      const roofFaces = buildBoxFaces(
        -1.48, 2.28, -1.22,
        1.48, 2.48, 1.22,
        {
          top: "#f0f6ff",
          bottom: "#2a4166",
          front: "#e0ecfc",
          back: "#6884ad",
          left: "#88a3ca",
          right: "#7592bd",
          stroke: "rgba(56, 189, 248, 0.42)"
        },
        3
      );

      // Helper to cull & render a volume cleanly in back-to-front depth order
      function renderVolume(faces) {
        const visible = [];
        for (const f of faces) {
          const cx3 = (f.pts[0].x + f.pts[1].x + f.pts[2].x + f.pts[3].x) * 0.25;
          const cy3 = (f.pts[0].y + f.pts[1].y + f.pts[2].y + f.pts[3].y) * 0.25;
          const cz3 = (f.pts[0].z + f.pts[1].z + f.pts[2].z + f.pts[3].z) * 0.25;
          const vx = cam.camPos.x - cx3;
          const vy = cam.camPos.y - cy3;
          const vz = cam.camPos.z - cz3;
          // In 1-point shift-lens mode use screen-space signed winding; in 2-point use exact 3D dot product
          const projPts = f.pts.map(P);
          let isFrontFacing;
          if (state.mode === "2pt") {
            isFrontFacing = f.n.x * vx + f.n.y * vy + f.n.z * vz > 0.001;
          } else {
            const ax = projPts[1].x - projPts[0].x;
            const ay = projPts[1].y - projPts[0].y;
            const bx = projPts[2].x - projPts[1].x;
            const by = projPts[2].y - projPts[1].y;
            const crossZ = ax * by - ay * bx;
            isFrontFacing = crossZ < -0.5;
          }
          if (!isFrontFacing) continue;
          const avgZ = (projPts[0].z + projPts[1].z + projPts[2].z + projPts[3].z) * 0.25;
          visible.push({ ...f, projPts, avgZ });
        }
        visible.sort((a, b) => b.avgZ - a.avgZ);
        for (const f of visible) {
          drawPoly(ctx, f.projPts, f.fill, f.stroke, 1.25);
        }
        return visible;
      }

      // Render architectural stack in strict elevation order (if camera is below roof, roof sits cleanly on top)
      renderVolume(plinthFaces);

      // Subtle architectural contact shadow cast by pavilion onto plinth top (y = 0.44)
      if (cam.camPos.y > 0.48) {
        drawPoly(
          ctx,
          [
            P({ x: -1.35, y: 0.44, z: -1.1 }),
            P({ x: 1.62, y: 0.44, z: -0.92 }),
            P({ x: 1.62, y: 0.44, z: 1.32 }),
            P({ x: -1.15, y: 0.44, z: 1.32 })
          ],
          "rgba(10, 22, 46, 0.22)",
          null
        );
      }

      const visPav = renderVolume(pavilionFaces);

      // 5. Exact Coplanar 3D Architectural Details (NEVER float or invert!)
      const frontVisible = visPav.some((f) => f.name === "front");
      const leftVisible = visPav.some((f) => f.name === "left");

      // Recessed Gallery Portal on Front Face (z = -1.1) with true 3D interior recess (z = -1.1 -> -0.62)
      if (frontVisible) {
        const px0 = -0.44, px1 = 0.44, py0 = 0.44, py1 = 1.62, pz0 = -1.1, pz1 = -0.62;
        const F_bl = P({ x: px0, y: py0, z: pz0 });
        const F_br = P({ x: px1, y: py0, z: pz0 });
        const F_tr = P({ x: px1, y: py1, z: pz0 });
        const F_tl = P({ x: px0, y: py1, z: pz0 });
        const I_bl = P({ x: px0, y: py0, z: pz1 });
        const I_br = P({ x: px1, y: py0, z: pz1 });
        const I_tr = P({ x: px1, y: py1, z: pz1 });
        const I_tl = P({ x: px0, y: py1, z: pz1 });

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(F_tl.x, F_tl.y);
        ctx.lineTo(F_tr.x, F_tr.y);
        ctx.lineTo(F_br.x, F_br.y);
        ctx.lineTo(F_bl.x, F_bl.y);
        ctx.closePath();
        ctx.clip();

        drawPoly(ctx, [F_tl, F_tr, F_br, F_bl], "#0c1729", null);
        drawPoly(ctx, [F_bl, F_br, I_br, I_bl], "#324c75", "rgba(56, 189, 248, 0.22)", 0.8);
        drawPoly(ctx, [F_tl, F_tr, I_tr, I_tl], "#162844", "rgba(56, 189, 248, 0.2)", 0.8);
        drawPoly(ctx, [F_tl, I_tl, I_bl, F_bl], "#263f66", "rgba(56, 189, 248, 0.22)", 0.8);
        drawPoly(ctx, [F_tr, I_tr, I_br, F_br], "#1b3052", "rgba(56, 189, 248, 0.22)", 0.8);
        drawPoly(ctx, [I_tl, I_tr, I_br, I_bl], "#08101e", "rgba(56, 189, 248, 0.32)", 0.9);
        ctx.restore();

        drawPoly(ctx, [F_tl, F_tr, F_br, F_bl], null, "rgba(255, 255, 255, 0.65)", 1.3);

        // Coplanar Upper Clerestory Glass Ribbon on Front Face
        const winFront = [
          P({ x: -1.06, y: 1.82, z: -1.1 }),
          P({ x: 1.06, y: 1.82, z: -1.1 }),
          P({ x: 1.06, y: 2.08, z: -1.1 }),
          P({ x: -1.06, y: 2.08, z: -1.1 })
        ];
        drawPoly(ctx, winFront, "#1b355e", "rgba(255, 255, 255, 0.52)", 1.1);
      }

      // Coplanar Ribbon Window on Left Face (x = -1.35)
      if (leftVisible) {
        const winLeft = [
          P({ x: -1.35, y: 1.38, z: -0.78 }),
          P({ x: -1.35, y: 1.38, z: 0.78 }),
          P({ x: -1.35, y: 1.92, z: 0.78 }),
          P({ x: -1.35, y: 1.92, z: -0.78 })
        ];
        drawPoly(ctx, winLeft, "#14294a", "rgba(243, 247, 253, 0.48)", 1.15);
      }

      renderVolume(roofFaces);

      // Highlight Nearest Plumb Vertical Corner Spine when Rays active
      if (state.showRays && state.mode === "2pt") {
        const spineBot = P({ x: -1.35, y: 0.44, z: -1.1 });
        const spineTop = P({ x: -1.35, y: 2.28, z: -1.1 });
        ctx.save();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(spineBot.x, spineBot.y);
        ctx.lineTo(spineTop.x, spineTop.y);
        ctx.stroke();
        ctx.restore();
      }

      drawHorizonAndMarkers(hy, cam.vps);
    }

    function updateLesson() {
      const hl = state.horizonPct;
      let viewLabel = "Eye-Level";
      let viewMath = "Horizon sits near standing eye height for balanced architectural proportion.";
      if (hl < 38) {
        viewLabel = "Bird's-Eye";
        viewMath = "High camera exposes plinth and roof terraces for immediate floorplan clarity.";
      } else if (hl > 58) {
        viewLabel = "Worm's-Eye";
        viewMath = "Low horizon angles roof lines downward, giving volumes heroic vertical scale.";
      }

      if (state.mode === "2pt") {
        const eqMm = Math.round(lerp(28, 85, (state.spreadPct - 20) / 76));
        const lensType = eqMm < 40 ? "Wide" : eqMm > 65 ? "Telephoto" : "50mm";
        if (metricMode) metricMode.textContent = "2-Point";
        if (metricHl) metricHl.textContent = `${hl}% (${viewLabel})`;
        if (metricLens) metricLens.textContent = `${eqMm}mm ${lensType}`;
        if (lessonText) {
          lessonText.innerHTML = `<strong>2-Point Math:</strong> All verticals stay 90 deg plumb while X-edges converge to VP-R and Z-edges converge to VP-L on HL = ${hl}%. ${viewMath}`;
        }
      } else {
        const vpPos = state.spreadPct < 42 ? "Left" : state.spreadPct > 68 ? "Right" : "Center";
        if (metricMode) metricMode.textContent = "1-Point";
        if (metricHl) metricHl.textContent = `${hl}% (${viewLabel})`;
        if (metricLens) metricLens.textContent = `VP ${vpPos}`;
        if (lessonText) {
          lessonText.innerHTML = `<strong>1-Point Math:</strong> Frontal planes stay parallel to the screen while every depth line converges to one VP (${vpPos}, HL = ${hl}%). ${viewMath}`;
        }
      }
    }

    function render() {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const hy = LOGICAL_H * (state.horizonPct / 100);
      drawBlueprintBackdrop(hy);
      drawArchitecturalScene(hy);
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
                  width="1344"
                  height="756"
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

                <div class="era-body-grid">
                  <div class="era-col">
                    <h3 class="era-title">${escapeHtml(era.name)}</h3>
                    <p class="term-eli5"><strong>3-SECOND ELI5:</strong> ${escapeHtml(era.eli5)}</p>
                    <p class="era-story">${escapeHtml(era.birthStory)}</p>
                    <div class="era-modern-box">
                      <strong>Modern UI Translation</strong>
                      <span>${escapeHtml(era.modernUiLesson)}</span>
                    </div>
                  </div>

                  <div class="era-col">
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
