import type { ReactNode } from "react";
import { Droplets, Scissors, Shovel, ShoppingBasket, Snowflake } from "lucide-react";
import type { PlantVisual } from "@/data/growing/visuals";
import type { GrowthPhase } from "@/lib/growth-phase";
import { cn } from "@/lib/utils";

/*
 * Yetişme aşaması çizimleri. Her sahne bitki tipine (ağaç, asma, kök...) göre kodla çizilir;
 * ürünün rengi, şekli ve çiçek rengi `data/growing/visuals.ts`ten gelir.
 * Tuval 240×160, toprak çizgisi y=118.
 */

const G = 118;
const C = {
  soil: "#C9A57E",
  soilDark: "#A88560",
  soilLight: "#D8BD98",
  leaf: "#6A9A5B",
  leafDark: "#4F7F47",
  leafLight: "#8DB876",
  stem: "#5B8650",
  wood: "#8A6A4F",
  woodDark: "#6E523C",
  pot: "#C0714A",
  potDark: "#A35C3A",
  stake: "#C8A97E",
  unripe: "#9DBF6A",
  water: "#7BA7BC",
  snow: "#D6E2EA",
  cut: "#C4704B",
};

type Stage = "young" | "grow" | "flower" | "forming" | "harvest" | "dormant" | "prune" | "bolt";

// ───────────────────────── Temel parçalar ─────────────────────────

function Leaf({ x, y, rot, len, fill = C.leaf, wide = 0.36 }: { x: number; y: number; rot: number; len: number; fill?: string; wide?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 0Q${len * 0.45} ${-len * wide} ${len} 0Q${len * 0.45} ${len * wide} 0 0Z`} fill={fill} />
      <path d={`M1 0L${len * 0.8} 0`} stroke="#00000020" strokeWidth={1} />
    </g>
  );
}

function Flower({ x, y, r = 2.4, color = "#FFFFFF" }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle
          key={a}
          cx={x + Math.cos((a * Math.PI) / 180) * r}
          cy={y + Math.sin((a * Math.PI) / 180) * r}
          r={r}
          fill={color}
          stroke="#00000014"
          strokeWidth={0.5}
        />
      ))}
      <circle cx={x} cy={y} r={r * 0.6} fill="#F2C14E" />
    </g>
  );
}

function Soil({ children }: { children?: ReactNode }) {
  return (
    <g>
      <rect x={0} y={G} width={240} height={42} fill={C.soil} />
      <path d={`M0 ${G}Q30 ${G - 3} 60 ${G}T120 ${G}T180 ${G}T240 ${G}V${G + 4}H0Z`} fill={C.soilDark} opacity={0.55} />
      {[
        [20, 140, 3],
        [58, 152, 2],
        [96, 146, 2.5],
        [178, 150, 3],
        [214, 138, 2],
        [150, 156, 2],
      ].map(([x, y, r]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={r} ry={r * 0.7} fill={C.soilDark} opacity={0.6} />
      ))}
      {children}
    </g>
  );
}

/** Ölçeği bitkinin toprak noktasına göre uygular. */
function Scale({ s, x = 120, children }: { s: number; x?: number; children: ReactNode }) {
  if (s === 1) return <>{children}</>;
  return <g transform={`translate(${x} ${G}) scale(${s}) translate(${-x} ${-G})`}>{children}</g>;
}

function Fruit({ x, y, r, color, shape }: { x: number; y: number; r: number; color: string; shape: string }) {
  if (shape === "pear")
    return (
      <path
        d={`M${x} ${y - r * 1.1}C${x + r * 0.5} ${y - r * 1.1} ${x + r * 0.45} ${y - r * 0.2} ${x + r} ${y + r * 0.4}C${x + r * 1.1} ${y + r * 1.3} ${x - r * 1.1} ${y + r * 1.3} ${x - r} ${y + r * 0.4}C${x - r * 0.45} ${y - r * 0.2} ${x - r * 0.5} ${y - r * 1.1} ${x} ${y - r * 1.1}Z`}
        fill={color}
      />
    );
  if (shape === "oval") return <ellipse cx={x} cy={y} rx={r * 0.8} ry={r * 1.05} fill={color} />;
  if (shape === "berry")
    return (
      <g fill={color}>
        <circle cx={x - r * 0.45} cy={y} r={r * 0.6} />
        <circle cx={x + r * 0.45} cy={y} r={r * 0.6} />
        <circle cx={x} cy={y - r * 0.5} r={r * 0.6} />
        <circle cx={x} cy={y + r * 0.5} r={r * 0.6} />
      </g>
    );
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="#FFFFFF" opacity={0.35} />
    </g>
  );
}

function Drops() {
  return (
    <g fill={C.water}>
      {[
        [78, 52],
        [92, 66],
        [72, 78],
        [88, 88],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y}c-3 4-4 6-4 8a4 4 0 0 0 8 0c0-2-1-4-4-8Z`} />
      ))}
    </g>
  );
}

function SnowDots() {
  return (
    <g fill={C.snow}>
      {[
        [40, 30],
        [70, 18],
        [180, 26],
        [206, 50],
        [30, 70],
        [196, 84],
        [100, 14],
        [150, 12],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.6} />
      ))}
    </g>
  );
}

function CutMarks({ points }: { points: [number, number][] }) {
  return (
    <g stroke={C.cut} strokeWidth={2} strokeLinecap="round">
      {points.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 4} ${y - 4}L${x + 4} ${y + 4}M${x + 4} ${y - 4}L${x - 4} ${y + 4}`} />
      ))}
    </g>
  );
}

const fruitR = (size: PlantVisual["size"]) => (size === "s" ? 3.8 : size === "l" ? 6 : 4.8);

// ───────────────────────── Ağaç ─────────────────────────

const CANOPY: [number, number, number][] = [
  [98, 62, 24],
  [142, 62, 24],
  [120, 44, 27],
  [120, 72, 22],
  [104, 42, 18],
  [138, 42, 18],
];
const TREE_SPOTS: [number, number][] = [
  [98, 58],
  [116, 36],
  [142, 54],
  [130, 74],
  [104, 78],
  [150, 72],
  [88, 70],
  [134, 40],
  [114, 60],
];

function Tree({ v, stage }: { v: PlantVisual; stage: Stage }) {
  if (v.shape === "banana") return <Banana v={v} stage={stage} />;
  const s = stage === "young" ? 0.55 : stage === "prune" ? 0.85 : 1;
  const bare = stage === "dormant";
  const canopyFill = stage === "flower" ? C.leafLight : C.leaf;
  return (
    <Scale s={s}>
      <path d={`M113 ${G}C115 100 116 90 117 78L123 78C124 90 125 100 127 ${G}Z`} fill={C.wood} />
      <g stroke={C.wood} strokeWidth={4} strokeLinecap="round" fill="none">
        <path d="M118 88Q104 76 94 62" />
        <path d="M122 84Q136 74 148 60" />
        <path d="M120 80Q121 66 120 46" />
        {bare && (
          <g strokeWidth={2.2}>
            <path d="M94 62L86 52M94 62L90 46M148 60L156 50M148 60L146 44M120 46L112 34M120 46L128 32M106 72L96 70M134 70L146 70" />
          </g>
        )}
      </g>
      {!bare && (
        <g>
          {CANOPY.map(([x, y, r]) => (
            <circle key={`d${x}-${y}`} cx={x} cy={y + 4} r={r} fill={C.leafDark} />
          ))}
          {CANOPY.map(([x, y, r]) => (
            <circle key={`l${x}-${y}`} cx={x} cy={y} r={r} fill={canopyFill} />
          ))}
        </g>
      )}
      {stage === "flower" && TREE_SPOTS.concat([[124, 50], [96, 46], [146, 40], [108, 30]]).map(([x, y]) => <Flower key={`${x}-${y}`} x={x} y={y} color={v.flower} />)}
      {stage === "forming" && TREE_SPOTS.map(([x, y]) => <Fruit key={`${x}-${y}`} x={x} y={y} r={fruitR(v.size) * 0.7} color={C.unripe} shape={v.shape} />)}
      {stage === "harvest" && TREE_SPOTS.map(([x, y]) => <Fruit key={`${x}-${y}`} x={x} y={y} r={fruitR(v.size)} color={v.color} shape={v.shape} />)}
      {stage === "dormant" && <SnowDots />}
      {stage === "prune" && <CutMarks points={[[84, 50], [158, 48], [112, 30]]} />}
    </Scale>
  );
}

function Banana({ v, stage }: { v: PlantVisual; stage: Stage }) {
  const s = stage === "young" ? 0.55 : 1;
  return (
    <Scale s={s}>
      <path d={`M114 ${G}L116 70L124 70L126 ${G}Z`} fill="#7E9A5A" />
      {[
        [-165, 54],
        [-125, 60],
        [-90, 50],
        [-55, 60],
        [-15, 54],
      ].map(([rot, len]) => (
        <Leaf key={rot} x={120} y={70} rot={rot} len={len} wide={0.3} fill={rot === -90 ? C.leafLight : C.leaf} />
      ))}
      {(stage === "flower" || stage === "forming" || stage === "harvest") && (
        <g>
          <path d="M124 72Q140 78 142 96" stroke="#6E8A4A" strokeWidth={2.5} fill="none" />
          <path d="M142 96c-5 2-6 10-1 14 5-3 6-11 1-14Z" fill={v.flower} />
        </g>
      )}
      {(stage === "forming" || stage === "harvest") &&
        [0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((i) => (
            <path
              key={`${row}-${i}`}
              d={`M${132 + i * 4} ${78 + row * 5}q8 -1 12 -6`}
              stroke={stage === "harvest" ? v.color : C.unripe}
              strokeWidth={3.5}
              strokeLinecap="round"
              fill="none"
            />
          ))
        )}
    </Scale>
  );
}

// ───────────────────────── Çalı ─────────────────────────

const CANES: [number, number, number, number][] = [
  [92, 96, 76, 60],
  [104, 82, 98, 46],
  [120, 76, 122, 40],
  [136, 82, 146, 46],
  [150, 96, 166, 60],
];

function Shrub({ v, stage }: { v: PlantVisual; stage: Stage }) {
  const s = stage === "young" ? 0.55 : stage === "prune" ? 0.8 : 1;
  const bare = stage === "dormant";
  const caneColor = v.shape === "berry" ? "#7D6A4C" : C.woodDark;
  return (
    <Scale s={s}>
      {CANES.map(([cx, cy, x, y]) => (
        <path key={`${x}`} d={`M120 ${G}Q${cx} ${cy} ${x} ${y}`} stroke={caneColor} strokeWidth={3} fill="none" strokeLinecap="round" />
      ))}
      {!bare &&
        CANES.flatMap(([cx, cy, x, y]) =>
          [0.45, 0.75, 1].map((t) => {
            const px = (1 - t) ** 2 * 120 + 2 * (1 - t) * t * cx + t * t * x;
            const py = (1 - t) ** 2 * G + 2 * (1 - t) * t * cy + t * t * y;
            const side = x < 120 ? -150 : -30;
            return <Leaf key={`${x}-${t}`} x={px} y={py} rot={t === 1 ? -90 + (x - 120) / 2 : side} len={13} fill={t === 0.75 ? C.leafDark : C.leaf} />;
          })
        )}
      {(stage === "flower" || stage === "forming" || stage === "harvest") &&
        CANES.map(([cx, cy, x, y]) => {
          const px = 0.36 * 120 + 0.48 * cx + 0.16 * x;
          const py = 0.36 * G + 0.48 * cy + 0.16 * y;
          const color = stage === "flower" ? undefined : stage === "forming" ? C.unripe : v.color;
          return stage === "flower" ? (
            <Flower key={`f${x}`} x={px + 6} y={py - 6} color={v.flower} />
          ) : (
            <g key={`b${x}`}>
              <Fruit x={px + 6} y={py - 4} r={4} color={color!} shape={v.shape} />
              <Fruit x={px - 3} y={py + 4} r={3.6} color={color!} shape={v.shape} />
            </g>
          );
        })}
      {stage === "dormant" && <SnowDots />}
      {stage === "prune" && <CutMarks points={[[78, 56], [164, 56]]} />}
    </Scale>
  );
}

// ───────────────────────── Asma ─────────────────────────

function Vine({ v, stage }: { v: PlantVisual; stage: Stage }) {
  const bare = stage === "dormant" || stage === "prune";
  if (stage === "young")
    return (
      <g>
        <rect x={130} y={64} width={3} height={G - 64} fill={C.stake} />
        <path d={`M120 ${G}C116 106 126 96 122 80`} stroke={C.woodDark} strokeWidth={3} fill="none" />
        {[
          [122, 96, -150],
          [123, 86, -40],
          [122, 80, -100],
        ].map(([x, y, r]) => (
          <Leaf key={`${x}-${y}`} x={x} y={y} rot={r} len={14} />
        ))}
      </g>
    );
  const arms = stage === "prune" ? ["M120 88Q104 86 92 88", "M120 88Q136 86 148 88"] : ["M120 88Q90 86 58 88", "M120 88Q150 86 182 88"];
  return (
    <g>
      <rect x={46} y={56} width={4} height={G - 56} fill={C.wood} />
      <rect x={190} y={56} width={4} height={G - 56} fill={C.wood} />
      <path d="M48 64H192M48 88H192" stroke="#9A9686" strokeWidth={1} />
      <path d={`M120 ${G}C114 106 126 98 120 88`} stroke={C.woodDark} strokeWidth={6} fill="none" strokeLinecap="round" />
      {arms.map((d) => (
        <path key={d} d={d} stroke={C.wood} strokeWidth={4} fill="none" strokeLinecap="round" />
      ))}
      {!bare && (
        <g>
          {["M78 88Q74 76 80 64", "M104 88Q100 76 104 64", "M138 88Q142 76 138 64", "M164 88Q168 76 162 64"].map((d) => (
            <path key={d} d={d} stroke={C.stem} strokeWidth={2} fill="none" />
          ))}
          {[64, 86, 108, 132, 154, 176].map((x, i) => (
            <Leaf key={`a${x}`} x={x} y={86} rot={-100 + (i % 2) * 30} len={17} fill={i % 2 ? C.leafDark : C.leaf} />
          ))}
          {[72, 96, 120, 146, 170].map((x, i) => (
            <Leaf key={`b${x}`} x={x} y={64} rot={-80 - (i % 2) * 30} len={15} fill={C.leafLight} />
          ))}
        </g>
      )}
      {stage === "flower" && [80, 120, 160].map((x) => <Flower key={x} x={x} y={95} r={1.8} color={v.flower} />)}
      {(stage === "forming" || stage === "harvest") &&
        [78, 120, 162].map((x) => {
          const color = stage === "harvest" ? v.color : C.unripe;
          if (v.shape === "bunch")
            return (
              <g key={x} fill={color}>
                {[4, 3, 2, 1].flatMap((n, row) =>
                  Array.from({ length: n }, (_, i) => <circle key={`${row}-${i}`} cx={x - (n - 1) * 3.4 + i * 6.8} cy={96 + row * 6} r={3.6} />)
                )}
              </g>
            );
          return (
            <g key={x}>
              <ellipse cx={x - 6} cy={98} rx={4.5} ry={6} fill={color} />
              <ellipse cx={x + 6} cy={100} rx={4.5} ry={6} fill={color} />
            </g>
          );
        })}
      {stage === "dormant" && <SnowDots />}
      {stage === "prune" && <CutMarks points={[[90, 88], [150, 88]]} />}
    </g>
  );
}

// ───────────────────────── Dik büyüyen sebzeler ─────────────────────────

function Upright({ v, stage }: { v: PlantVisual; stage: Stage }) {
  if (v.shape === "cob") return <Corn v={v} stage={stage} />;
  if (v.shape === "bud") return <Artichoke v={v} stage={stage} />;
  if (v.shape === "sprouts") return <Sprouts v={v} stage={stage} />;

  const top = stage === "young" || stage === "dormant" ? 92 : stage === "grow" ? 56 : 46;
  const climbing = v.shape === "pod";
  const nodes: number[] = [];
  for (let y = G - 12; y > top + 4; y -= 12) nodes.push(y);
  const stemPath = climbing
    ? `M120 ${G}` + nodes.map((y, i) => `Q${i % 2 ? 112 : 128} ${y + 6} 120 ${y}`).join("") + `L120 ${top}`
    : `M120 ${G}C116 ${G - 30} 124 ${top + 30} 120 ${top}`;
  const fruitNodes = nodes.slice(1, 4);

  return (
    <g>
      {stage !== "young" && stage !== "dormant" && <rect x={132} y={top - 8} width={3} height={G - top + 8} fill={C.stake} rx={1} />}
      <path d={stemPath} stroke={C.stem} strokeWidth={3} fill="none" strokeLinecap="round" />
      {nodes.map((y, i) => (
        <Leaf key={y} x={120} y={y} rot={i % 2 ? -35 : -145} len={stage === "young" ? 13 : 17} fill={i % 3 === 1 ? C.leafDark : C.leaf} />
      ))}
      <Leaf x={120} y={top} rot={-70} len={12} fill={C.leafLight} />
      <Leaf x={120} y={top} rot={-110} len={12} fill={C.leafLight} />
      {stage === "flower" && fruitNodes.map((y, i) => <Flower key={y} x={i % 2 ? 106 : 134} y={y - 4} r={2.6} color={v.flower} />)}
      {(stage === "forming" || stage === "harvest") &&
        fruitNodes.map((y, i) => {
          const x = i % 2 ? 106 : 134;
          const ripe = stage === "harvest";
          const color = ripe ? v.color : C.unripe;
          const k = ripe ? 1 : 0.6;
          if (v.shape === "round")
            return (
              <g key={y}>
                <Fruit x={x} y={y + 4} r={7 * k} color={color} shape="round" />
                <Fruit x={x + (i % 2 ? -8 : 8)} y={y + 8} r={5.5 * k} color={color} shape="round" />
              </g>
            );
          if (v.shape === "long") {
            const w = v.color === "#4B2A5C" ? 6 : 4;
            return (
              <g key={y}>
                <path d={`M${x} ${y}q${w} ${10 * k} ${w * 0.4} ${22 * k}q-${w} -${4 * k} -${w * 1.4} -${22 * k}Z`} fill={color} />
                <path d={`M${x - 3} ${y}h6`} stroke={C.leafDark} strokeWidth={3} strokeLinecap="round" />
              </g>
            );
          }
          // bakla, fasulye, bezelye, bamya
          const up = v.color === "#6FA34A";
          return (
            <g key={y} stroke={color} strokeWidth={up ? 4 : 3} strokeLinecap="round" fill="none">
              <path d={up ? `M${x} ${y}q2 -${9 * k} 0 -${16 * k}` : `M${x} ${y}q4 ${10 * k} 1 ${20 * k}`} />
              <path d={up ? `M${x + 5} ${y + 2}q2 -${9 * k} 0 -${16 * k}` : `M${x + 5} ${y}q4 ${10 * k} 1 ${18 * k}`} />
            </g>
          );
        })}
      {stage === "dormant" && <SnowDots />}
    </g>
  );
}

function Corn({ v, stage }: { v: PlantVisual; stage: Stage }) {
  const top = stage === "young" ? 92 : 46;
  const nodes = stage === "young" ? [110, 102] : [108, 96, 84, 72, 60];
  return (
    <g>
      <path d={`M120 ${G}L120 ${top}`} stroke="#7FA35A" strokeWidth={stage === "young" ? 3 : 5} strokeLinecap="round" />
      {nodes.map((y, i) => (
        <path
          key={y}
          d={i % 2 ? `M120 ${y}Q100 ${y - 18} 76 ${y + 4}` : `M120 ${y}Q140 ${y - 18} 164 ${y + 4}`}
          stroke={i % 3 === 1 ? C.leafDark : C.leaf}
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
        />
      ))}
      {(stage === "flower" || stage === "forming" || stage === "harvest") && (
        <g stroke={v.flower} strokeWidth={1.6} strokeLinecap="round">
          {[-40, -20, 0, 20, 40].map((a) => (
            <path key={a} d={`M120 ${top}l${a / 4} -12`} />
          ))}
        </g>
      )}
      {(stage === "forming" || stage === "harvest") && (
        <g>
          <path d="M122 88q14 -4 12 18q-10 2 -12 -18Z" fill={C.leafLight} />
          {stage === "harvest" && <ellipse cx={128} cy={94} rx={4} ry={8} fill={v.color} />}
          <path d="M126 86q4 -8 10 -8" stroke="#B08A4A" strokeWidth={1.5} fill="none" />
        </g>
      )}
    </g>
  );
}

function Artichoke({ v, stage }: { v: PlantVisual; stage: Stage }) {
  const small = stage === "young" || stage === "dormant";
  const leafLen = small ? 20 : 36;
  const fill = stage === "dormant" ? "#B7A47E" : "#8FA88A";
  return (
    <g>
      {[-170, -140, -110, -70, -40, -10].map((r) => (
        <Leaf key={r} x={120} y={G - 2} rot={r} len={leafLen} fill={fill} wide={0.28} />
      ))}
      {(stage === "flower" || stage === "forming" || stage === "harvest") && (
        <g>
          <path d={`M120 ${G}L120 54`} stroke="#7D9878" strokeWidth={4} />
          <circle cx={120} cy={48} r={10} fill={v.color} />
          <path d="M112 46q8 -6 16 0M113 51q7 -5 14 0" stroke="#4E6A42" strokeWidth={1.2} fill="none" />
          {stage === "flower" && (
            <g stroke={v.flower} strokeWidth={2} strokeLinecap="round">
              {[-60, -40, -20, 0, 20, 40, 60].map((a) => (
                <path key={a} d={`M120 40l${a / 6} -10`} />
              ))}
            </g>
          )}
        </g>
      )}
    </g>
  );
}

function Sprouts({ v, stage }: { v: PlantVisual; stage: Stage }) {
  const top = stage === "young" ? 92 : 48;
  const sprouts = stage === "young" ? [] : [100, 90, 80, 70, 60];
  return (
    <g>
      <path d={`M120 ${G}L120 ${top}`} stroke={C.leafDark} strokeWidth={7} strokeLinecap="round" />
      {sprouts.map((y, i) => (
        <circle key={y} cx={i % 2 ? 113 : 127} cy={y} r={stage === "harvest" ? 5 : stage === "forming" ? 3.6 : 2} fill={stage === "harvest" ? v.color : C.leafLight} />
      ))}
      {[-160, -120, -90, -60, -20].map((r) => (
        <Leaf key={r} x={120} y={top} rot={r} len={stage === "young" ? 16 : 26} wide={0.45} fill={r === -90 ? C.leafLight : C.leaf} />
      ))}
    </g>
  );
}

// ───────────────────────── Yere yayılanlar ─────────────────────────

function Trailing({ v, stage }: { v: PlantVisual; stage: Stage }) {
  if (v.shape === "berry") return <Strawberry v={v} stage={stage} />;
  if (stage === "young")
    return (
      <g>
        <path d={`M120 ${G}L120 104`} stroke={C.stem} strokeWidth={2.5} />
        {[-150, -110, -70, -30].map((r) => (
          <Leaf key={r} x={120} y={104} rot={r} len={14} wide={0.5} />
        ))}
      </g>
    );
  const leafXs = [70, 92, 116, 140, 164, 190];
  return (
    <g>
      <path d={`M60 ${G - 2}Q100 ${G - 10} 140 ${G - 3}T214 ${G - 4}`} stroke={C.stem} strokeWidth={2.5} fill="none" />
      <path d="M128 112q6 -10 0 -12q-4 2 -1 6M184 112q6 -8 1 -11" stroke={C.stem} strokeWidth={1.2} fill="none" />
      {leafXs.map((x, i) => (
        <Leaf key={x} x={x} y={G - 6} rot={-80 - (i % 3) * 25} len={20} wide={0.55} fill={i % 2 ? C.leafDark : C.leaf} />
      ))}
      {stage === "flower" && [104, 152, 200].map((x) => <Flower key={x} x={x} y={G - 12} r={3.2} color={v.flower} />)}
      {(stage === "forming" || stage === "harvest") && <TrailingFruit v={v} ripe={stage === "harvest"} />}
    </g>
  );
}

function TrailingFruit({ v, ripe }: { v: PlantVisual; ripe: boolean }) {
  const color = ripe ? v.color : C.unripe;
  const k = ripe ? 1 : 0.55;
  if (v.shape === "melon")
    return (
      <g>
        <ellipse cx={142} cy={G - 12 * k} rx={22 * k} ry={14 * k} fill={color} />
        {v.color === "#3E7B3A" ? (
          <path
            d={`M${126 * 1} ${G - 12 * k}q16 -${10 * k} 32 0M${128} ${G - 6 * k}q14 -${8 * k} 28 0M${130} ${G - 18 * k}q12 -${6 * k} 24 0`}
            stroke="#2C5A2A"
            strokeWidth={2}
            fill="none"
            transform={`translate(${(1 - k) * 16} 0)`}
          />
        ) : (
          <path d={`M${142 - 14 * k} ${G - 12 * k}h${28 * k}M142 ${G - 24 * k}v${24 * k}`} stroke="#C9B44E" strokeWidth={1} />
        )}
      </g>
    );
  if (v.shape === "pumpkin")
    return (
      <g>
        <ellipse cx={130} cy={G - 13 * k} rx={9 * k} ry={13 * k} fill={color} />
        <ellipse cx={152} cy={G - 13 * k} rx={9 * k} ry={13 * k} fill={color} />
        <ellipse cx={141} cy={G - 13 * k} rx={11 * k} ry={14 * k} fill={color} />
        <path d={`M141 ${G - 26 * k}q2 -6 6 -7`} stroke={C.woodDark} strokeWidth={2.5} fill="none" />
      </g>
    );
  // kabak ve salatalık
  return (
    <g>
      <rect x={124} y={G - 12} width={34 * k} height={10} rx={5} fill={color} transform={`rotate(-6 ${124} ${G - 7})`} />
      <rect x={176} y={G - 10} width={24 * k} height={8} rx={4} fill={color} />
    </g>
  );
}

function Strawberry({ v, stage }: { v: PlantVisual; stage: Stage }) {
  const s = stage === "young" ? 0.7 : 1;
  const berry = (x: number, y: number, color: string, r: number) => (
    <g key={`${x}-${y}`}>
      <path d={`M${x - r} ${y}q${r} ${r * 2.6} ${r * 2} 0q-${r} -${r * 0.9} -${r * 2} 0Z`} fill={color} />
      <path d={`M${x - r * 0.8} ${y}l${r * 0.8} -${r * 0.6}l${r * 0.8} ${r * 0.6}`} stroke={C.leafDark} strokeWidth={1.5} fill="none" />
    </g>
  );
  return (
    <Scale s={s}>
      {stage !== "young" && (
        <g>
          <path d={`M120 ${G - 2}Q160 ${G - 14} 196 ${G - 2}M120 ${G - 2}Q84 ${G - 12} 48 ${G - 2}`} stroke="#B5584A" strokeWidth={1.5} fill="none" />
          {[52, 192].map((x) => (
            <g key={x}>
              <Leaf x={x} y={G - 2} rot={-60} len={10} wide={0.5} />
              <Leaf x={x} y={G - 2} rot={-120} len={10} wide={0.5} />
            </g>
          ))}
        </g>
      )}
      {[-150, -120, -90, -60, -30].map((r) => (
        <g key={r}>
          <path d={`M120 ${G}l${Math.cos((r * Math.PI) / 180) * 14} ${Math.sin((r * Math.PI) / 180) * 14}`} stroke={C.stem} strokeWidth={1.6} />
          <Leaf x={120 + Math.cos((r * Math.PI) / 180) * 14} y={G + Math.sin((r * Math.PI) / 180) * 14} rot={r} len={14} wide={0.55} fill={r === -90 ? C.leafDark : C.leaf} />
        </g>
      ))}
      {stage === "flower" && [100, 140].map((x) => <Flower key={x} x={x} y={G - 10} r={3} color={v.flower} />)}
      {(stage === "forming" || stage === "harvest") && [
        berry(100, G - 12, stage === "harvest" ? v.color : "#E9EFC9", stage === "harvest" ? 5 : 3.5),
        berry(140, G - 10, stage === "harvest" ? v.color : "#E9EFC9", stage === "harvest" ? 5.5 : 3.5),
      ]}
    </Scale>
  );
}

// ───────────────────────── Yapraklılar ─────────────────────────

function Leafy({ v, stage }: { v: PlantVisual; stage: Stage }) {
  if (v.shape === "spears") return <Asparagus v={v} stage={stage} />;
  if (v.shape === "feathery") return <Dill v={v} stage={stage} />;

  const len = { young: 16, dormant: 14, bolt: 20, grow: 30, prune: 30, flower: 30, forming: 34, harvest: 40 }[stage];
  const headLike = v.shape === "head" || v.shape === "curd" || v.shape === "florets";
  const angles = headLike ? [-172, -150, -125, -55, -30, -8] : [-160, -138, -116, -94, -72, -50, -28];
  const leafColor = headLike ? (v.shape === "head" ? "#8DB876" : C.leaf) : v.color;
  const wide = v.shape === "lettuce" || headLike ? 0.55 : 0.38;

  return (
    <g>
      {angles.map((r, i) => {
        const ox = 120 + Math.cos((r * Math.PI) / 180) * (v.stem ? len * 0.35 : 0);
        const oy = G + Math.sin((r * Math.PI) / 180) * (v.stem ? len * 0.35 : 0);
        return (
          <g key={r}>
            {v.stem && <path d={`M120 ${G}L${ox} ${oy}`} stroke={v.stem} strokeWidth={2.5} strokeLinecap="round" />}
            <Leaf x={ox} y={oy} rot={r} len={len} wide={wide} fill={i % 2 && !headLike ? C.leafDark : leafColor} />
          </g>
        );
      })}
      {v.shape === "lettuce" &&
        [-130, -90, -50].map((r) => <Leaf key={`i${r}`} x={120} y={G} rot={r} len={len * 0.75} wide={0.6} fill={C.leafLight} />)}
      {headLike && stage !== "young" && stage !== "grow" && stage !== "bolt" && <Head v={v} ripe={stage === "harvest"} />}
      {stage === "bolt" && (
        <g>
          <path d={`M120 ${G}L120 36`} stroke={C.stem} strokeWidth={2.5} />
          <path d="M120 70L106 56M120 58L134 46M120 46L110 36" stroke={C.stem} strokeWidth={1.8} />
          {[
            [106, 54],
            [134, 44],
            [110, 34],
            [120, 32],
            [126, 38],
          ].map(([x, y]) => (
            <Flower key={`${x}-${y}`} x={x} y={y} r={2} color={v.flower} />
          ))}
        </g>
      )}
      {stage === "dormant" && <SnowDots />}
    </g>
  );
}

function Head({ v, ripe }: { v: PlantVisual; ripe: boolean }) {
  const k = ripe ? 1 : 0.65;
  if (v.shape === "head")
    return (
      <g>
        <circle cx={120} cy={G - 20 * k} r={20 * k} fill={v.color} />
        <path d={`M${120 - 14 * k} ${G - 26 * k}q14 -${10 * k} 28 0M${120 - 10 * k} ${G - 14 * k}q10 -${8 * k} 22 2`} stroke="#9FBF72" strokeWidth={1.5} fill="none" />
      </g>
    );
  const color = v.shape === "curd" ? v.color : v.color;
  const r = (v.shape === "curd" ? 7 : 6.5) * k;
  const cy = G - (v.shape === "florets" ? 26 : 16) * k;
  return (
    <g>
      {v.shape === "florets" && <path d={`M120 ${G}L120 ${cy}`} stroke={C.leafLight} strokeWidth={5} />}
      {[
        [0, 0],
        [-1.6, 0.4],
        [1.6, 0.4],
        [-0.8, -1.1],
        [0.8, -1.1],
        [0, -2],
      ].map(([dx, dy]) => (
        <circle key={`${dx}-${dy}`} cx={120 + dx * r * 1.1} cy={cy + dy * r * 0.9} r={r} fill={color} stroke="#00000012" />
      ))}
    </g>
  );
}

function Dill({ v, stage }: { v: PlantVisual; stage: Stage }) {
  const h = { young: 22, dormant: 18, bolt: 50, grow: 44, prune: 44, flower: 44, forming: 50, harvest: 58 }[stage];
  const stems = [-125, -105, -90, -75, -55];
  return (
    <g stroke={v.color} strokeLinecap="round" fill="none">
      {stems.map((a) => {
        const x2 = 120 + Math.cos((a * Math.PI) / 180) * h;
        const y2 = G + Math.sin((a * Math.PI) / 180) * h;
        return (
          <g key={a}>
            <path d={`M120 ${G}L${x2} ${y2}`} strokeWidth={1.8} />
            {[0.4, 0.6, 0.8, 0.95].map((t) => {
              const px = 120 + (x2 - 120) * t;
              const py = G + (y2 - G) * t;
              return <path key={t} d={`M${px} ${py}l-6 -3M${px} ${py}l6 -3`} strokeWidth={1} />;
            })}
          </g>
        );
      })}
      {stage === "bolt" && (
        <g>
          {[
            [98, 70],
            [120, 62],
            [142, 70],
          ].map(([x, y]) => (
            <g key={x}>
              {[-50, -25, 0, 25, 50].map((a) => (
                <path key={a} d={`M${x} ${y + 8}l${a / 5} -9`} strokeWidth={1} />
              ))}
              <circle cx={x} cy={y - 2} r={4} fill={v.flower} stroke="none" opacity={0.85} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

function Asparagus({ v, stage }: { v: PlantVisual; stage: Stage }) {
  const crown = (
    <g>
      <ellipse cx={120} cy={G + 10} rx={8} ry={4} fill="#B89A6E" />
      {[-60, -30, 0, 30, 60, 90, 120, 150].map((a) => (
        <path key={a} d={`M120 ${G + 10}l${Math.cos((a * Math.PI) / 180) * 22} ${Math.abs(Math.sin((a * Math.PI) / 180)) * 14 + 6}`} stroke="#B89A6E" strokeWidth={2} />
      ))}
    </g>
  );
  if (stage === "harvest" || stage === "young" || stage === "forming") {
    const xs = stage === "harvest" ? [104, 116, 128, 140] : [120];
    return (
      <g>
        {crown}
        {xs.map((x, i) => {
          const h = stage === "harvest" ? 28 + (i % 2) * 8 : 12;
          return (
            <g key={x}>
              <rect x={x - 3} y={G - h} width={6} height={h + 4} rx={3} fill={v.color} />
              <path d={`M${x - 3} ${G - h + 4}l3 -3l3 3M${x - 3} ${G - h + 10}l3 -2l3 2`} stroke="#4E7A3A" strokeWidth={1} fill="none" />
            </g>
          );
        })}
      </g>
    );
  }
  if (stage === "dormant")
    return (
      <g>
        {crown}
        <path d={`M86 ${G}q34 -10 68 0`} stroke="#C9B07A" strokeWidth={6} fill="none" strokeLinecap="round" />
        <SnowDots />
      </g>
    );
  // eğrelti gibi yapraklanan dönem
  return (
    <g>
      {crown}
      {[-110, -90, -70].map((a) => {
        const x2 = 120 + Math.cos((a * Math.PI) / 180) * 70;
        const y2 = G + Math.sin((a * Math.PI) / 180) * 70;
        return (
          <g key={a} stroke={C.leafLight} strokeLinecap="round">
            <path d={`M120 ${G}L${x2} ${y2}`} stroke={C.stem} strokeWidth={2} />
            {[0.3, 0.45, 0.6, 0.75, 0.9].map((t) => {
              const px = 120 + (x2 - 120) * t;
              const py = G + (y2 - G) * t;
              return <path key={t} d={`M${px} ${py}l-9 -2M${px} ${py}l9 -2`} strokeWidth={2.5} />;
            })}
          </g>
        );
      })}
    </g>
  );
}

// ───────────────────────── Kökler ve soğanlar ─────────────────────────

function Root({ v, stage }: { v: PlantVisual; stage: Stage }) {
  const k = { young: 0.3, dormant: 0.35, bolt: 0.7, grow: 0.55, prune: 0.55, flower: 0.85, forming: 0.8, harvest: 1 }[stage];
  if (v.shape === "bulb") return <Bulb v={v} stage={stage} k={k} />;
  if (v.shape === "shaft") return <Leek v={v} stage={stage} k={k} />;
  if (v.shape === "tuber") return <Potato v={v} stage={stage} k={k} />;

  const leafLen = 14 + 18 * k;
  return (
    <g>
      {v.shape === "taproot" ? (
        <g stroke={C.leaf} strokeLinecap="round" fill="none">
          {[-120, -100, -80, -60].map((a) => {
            const x2 = 120 + Math.cos((a * Math.PI) / 180) * leafLen * 1.4;
            const y2 = G + Math.sin((a * Math.PI) / 180) * leafLen * 1.4;
            return (
              <g key={a}>
                <path d={`M120 ${G}L${x2} ${y2}`} strokeWidth={1.6} />
                {[0.5, 0.7, 0.9].map((t) => (
                  <circle key={t} cx={120 + (x2 - 120) * t} cy={G + (y2 - G) * t} r={3.4} fill={C.leaf} stroke="none" />
                ))}
              </g>
            );
          })}
          <path
            d={`M${120 - 6 * k} ${G - 2}L${120 + 6 * k} ${G - 2}L120 ${G + 40 * k}Z`}
            fill={v.color}
            stroke="none"
          />
          <path d={`M${120 - 4 * k} ${G + 10 * k}h${5 * k}M${120 - 2 * k} ${G + 22 * k}h${4 * k}`} stroke="#00000025" strokeWidth={1} />
        </g>
      ) : (
        <g>
          {[-130, -105, -80, -55].map((r, i) => {
            const ox = 120 + Math.cos((r * Math.PI) / 180) * leafLen * 0.4;
            const oy = G - 6 * k + Math.sin((r * Math.PI) / 180) * leafLen * 0.4;
            return (
              <g key={r}>
                <path d={`M120 ${G - 6 * k}L${ox} ${oy}`} stroke={v.stem ?? C.stem} strokeWidth={2} />
                <Leaf x={ox} y={oy} rot={r} len={leafLen} wide={0.45} fill={i % 2 ? C.leafDark : C.leaf} />
              </g>
            );
          })}
          <path d={`M120 ${G + 12 * k}l0 ${12 + 8 * k}`} stroke={v.color} strokeWidth={1.5} />
          <circle cx={120} cy={G + 4 * k} r={4 + 11 * k} fill={v.color} stroke="#00000018" />
          {v.stem && v.color === "#EDE4F0" && (
            <path d={`M${120 - (4 + 11 * k)} ${G + 4 * k}a${4 + 11 * k} ${4 + 11 * k} 0 0 1 ${2 * (4 + 11 * k)} 0Z`} fill={v.stem} opacity={0.85} />
          )}
        </g>
      )}
      {stage === "dormant" && <SnowDots />}
    </g>
  );
}

function Bulb({ v, stage, k }: { v: PlantVisual; stage: Stage; k: number }) {
  const slim = v.color === "#F4F1E6";
  const r = (slim ? 3 + 3 * k : 3 + 10 * k) * (stage === "young" ? 0.8 : 1);
  const flop = stage === "harvest" && !slim;
  const h = 30 + 36 * k;
  return (
    <g>
      {[-115, -100, -88, -76, -62].map((a, i) => {
        const x2 = 120 + Math.cos((a * Math.PI) / 180) * h;
        const y2 = G - r + Math.sin((a * Math.PI) / 180) * h;
        const d = flop ? `M120 ${G - r}Q${120 + (i - 2) * 12} ${G - 30} ${120 + (i - 2) * 26} ${G - 6}` : `M120 ${G - r}L${x2} ${y2}`;
        return <path key={a} d={d} stroke={i % 2 ? C.leafDark : C.leaf} strokeWidth={3.5} strokeLinecap="round" fill="none" />;
      })}
      <path d={`M120 ${G - r * 2.2}C${120 + r * 1.3} ${G - r} ${120 + r} ${G + r * 0.6} 120 ${G + r * 0.6}C${120 - r} ${G + r * 0.6} ${120 - r * 1.3} ${G - r} 120 ${G - r * 2.2}Z`} fill={v.color} stroke="#00000018" />
      <path d={`M116 ${G + r * 0.6}l-3 7M120 ${G + r * 0.6}v8M124 ${G + r * 0.6}l3 7`} stroke="#E8DCC2" strokeWidth={1} />
      {stage === "dormant" && <SnowDots />}
    </g>
  );
}

function Leek({ v, stage, k }: { v: PlantVisual; stage: Stage; k: number }) {
  const h = 14 + 22 * k;
  const w = 4 + 5 * k;
  return (
    <g>
      <rect x={120 - w / 2} y={G - h} width={w} height={h + 10} rx={w / 2} fill={v.color} stroke="#00000014" />
      {[-140, -115, -65, -40].map((a, i) => (
        <path
          key={a}
          d={`M120 ${G - h}l${Math.cos((a * Math.PI) / 180) * (24 + 20 * k)} ${Math.sin((a * Math.PI) / 180) * (24 + 20 * k)}`}
          stroke={i % 2 ? C.leafDark : "#5F8F6A"}
          strokeWidth={5}
          strokeLinecap="round"
        />
      ))}
      {stage === "forming" && <path d={`M${120 - 26} ${G}Q120 ${G - h * 0.7} ${120 + 26} ${G}Z`} fill={C.soilLight} />}
      <path d={`M116 ${G + 10}l-4 8M120 ${G + 10}v9M124 ${G + 10}l4 8`} stroke="#E8DCC2" strokeWidth={1} />
    </g>
  );
}

function Potato({ v, stage, k }: { v: PlantVisual; stage: Stage; k: number }) {
  const tubers: [number, number, number][] =
    stage === "young" ? [] : [
      [102, 136, 8],
      [138, 140, 9],
      [118, 150, 7],
    ];
  return (
    <g>
      <path d={`M120 ${G}L120 ${G - 30 * k - 10}`} stroke={C.stem} strokeWidth={2.5} />
      {[-160, -130, -100, -80, -50, -20].map((r, i) => (
        <Leaf key={r} x={120} y={G - (i % 3) * 10 * k - 6} rot={r} len={12 + 12 * k} wide={0.5} fill={i % 2 ? C.leafDark : C.leaf} />
      ))}
      {stage === "flower" && [108, 120, 132].map((x) => <Flower key={x} x={x} y={G - 30 * k - 14} r={2.4} color={v.flower} />)}
      <path d={`M120 ${G}L120 ${G + 18}M120 ${G + 8}L104 ${G + 16}M120 ${G + 10}L136 ${G + 20}`} stroke="#E8DCC2" strokeWidth={1.2} />
      {tubers.map(([x, y, r]) => (
        <ellipse key={x} cx={x} cy={y} rx={r * (stage === "harvest" ? 1.2 : 0.7)} ry={r * 0.75 * (stage === "harvest" ? 1.2 : 0.7)} fill={v.color} stroke="#00000018" />
      ))}
    </g>
  );
}

// ───────────────────────── Ortak sahneler ─────────────────────────

function SeedScene({ v }: { v: PlantVisual }) {
  const woody = v.type === "tree" || v.type === "shrub" || v.type === "vine";
  if (woody) {
    return (
      <g>
        <path d={`M100 96L140 96L136 ${G}L104 ${G}Z`} fill={C.pot} />
        <rect x={98} y={92} width={44} height={6} rx={2} fill={C.potDark} />
        <path d="M120 94L120 58" stroke={C.wood} strokeWidth={3} />
        {v.shape === "banana"
          ? [-150, -95, -35].map((r) => <Leaf key={r} x={120} y={60} rot={r} len={26} wide={0.3} />)
          : [
              [120, 58, -90],
              [120, 64, -150],
              [120, 64, -30],
              [120, 72, -160],
              [120, 72, -20],
            ].map(([x, y, r]) => <Leaf key={`${y}${r}`} x={x} y={y} rot={r} len={14} fill={r === -90 ? C.leafLight : C.leaf} />)}
      </g>
    );
  }
  if (v.shape === "tuber")
    return (
      <g>
        <ellipse cx={120} cy={G + 16} rx={15} ry={10} fill={v.color} stroke="#00000018" />
        <path d={`M114 ${G + 8}q-2 -8 2 -12M126 ${G + 8}q2 -8 -1 -12`} stroke="#B9D38F" strokeWidth={3} strokeLinecap="round" fill="none" />
      </g>
    );
  if (v.shape === "bulb")
    return (
      <g>
        {[84, 120, 156].map((x) => (
          <path key={x} d={`M${x} ${G - 2}C${x + 7} ${G + 6} ${x + 6} ${G + 16} ${x} ${G + 16}C${x - 6} ${G + 16} ${x - 7} ${G + 6} ${x} ${G - 2}Z`} fill={v.color} stroke="#00000020" />
        ))}
      </g>
    );
  if (v.cutting)
    return (
      <g>
        <ellipse cx={120} cy={G + 10} rx={9} ry={5} fill="#B89A6E" />
        {[-40, 0, 40, 140, 180, 220].map((a) => (
          <path key={a} d={`M120 ${G + 10}l${Math.cos((a * Math.PI) / 180) * 18} ${Math.abs(Math.sin((a * Math.PI) / 180)) * 10 + 6}`} stroke="#B89A6E" strokeWidth={1.5} />
        ))}
        <path d={`M118 ${G + 6}q-2 -10 2 -16`} stroke={C.leafLight} strokeWidth={3} strokeLinecap="round" fill="none" />
      </g>
    );
  return (
    <g>
      {[84, 120, 156].map((x) => (
        <g key={x}>
          <path d={`M${x} ${G}V${G + 14}`} stroke={C.soilDark} strokeDasharray="2 2" />
          <ellipse cx={x} cy={G + 18} rx={4.5} ry={3} fill={C.woodDark} transform={`rotate(20 ${x} ${G + 18})`} />
        </g>
      ))}
      {[70, 102, 138, 170].map((x) => (
        <path key={x} d={`M${x - 10} ${G}q10 -6 20 0`} fill={C.soilLight} />
      ))}
    </g>
  );
}

function SproutAt({ x, faded }: { x: number; faded?: boolean }) {
  return (
    <g opacity={faded ? 0.35 : 1}>
      <path d={`M${x} ${G + 16}q-2 6 0 12M${x} ${G + 16}q4 4 6 8`} stroke="#E8DCC2" strokeWidth={1} fill="none" />
      <ellipse cx={x} cy={G + 16} rx={3} ry={2} fill={C.woodDark} />
      <path d={`M${x} ${G + 14}Q${x - 2} ${G} ${x} ${G - 12}`} stroke={C.stem} strokeWidth={2} fill="none" />
      <Leaf x={x} y={G - 12} rot={-150} len={11} fill={C.leafLight} wide={0.5} />
      <Leaf x={x} y={G - 12} rot={-30} len={11} fill={C.leafLight} wide={0.5} />
    </g>
  );
}

function SeedlingScene() {
  return (
    <g>
      <rect x={62} y={102} width={116} height={16} rx={2} fill="#5E6B5A" />
      {[82, 120, 158].map((x) => (
        <g key={x}>
          <rect x={x - 16} y={104} width={32} height={6} fill="#4A3A2C" />
          <path d={`M${x} 106L${x} 84`} stroke={C.stem} strokeWidth={2} />
          <Leaf x={x} y={96} rot={-160} len={9} fill={C.leafLight} wide={0.5} />
          <Leaf x={x} y={96} rot={-20} len={9} fill={C.leafLight} wide={0.5} />
          <Leaf x={x} y={86} rot={-130} len={12} wide={0.45} />
          <Leaf x={x} y={86} rot={-50} len={12} wide={0.45} />
        </g>
      ))}
    </g>
  );
}

function SoilScene() {
  return (
    <g>
      {[50, 100, 150, 200].map((x) => (
        <path key={x} d={`M${x - 22} ${G}q22 -12 44 0`} fill={C.soilLight} />
      ))}
      <path d={`M176 ${G - 2}l14 -36`} stroke={C.wood} strokeWidth={3} strokeLinecap="round" />
      <path d={`M184 ${G - 22}h18v10h-18z`} fill="#8A8F8A" transform={`rotate(-68 190 ${G - 20})`} />
      <g fill="#7E6248">
        {[
          [44, 110],
          [90, 108],
          [140, 109],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={1.6} />
        ))}
      </g>
    </g>
  );
}

function ThinScene() {
  return (
    <g>
      {[56, 88, 120, 152, 184].map((x, i) => (
        <SproutAt key={x} x={x} faded={i % 2 === 1} />
      ))}
      <CutMarks points={[[88, 92], [152, 92]]} />
    </g>
  );
}

function PlantBody({ v, stage }: { v: PlantVisual; stage: Stage }) {
  switch (v.type) {
    case "tree":
      return <Tree v={v} stage={stage} />;
    case "shrub":
      return <Shrub v={v} stage={stage} />;
    case "vine":
      return <Vine v={v} stage={stage} />;
    case "upright":
      return <Upright v={v} stage={stage} />;
    case "trailing":
      return <Trailing v={v} stage={stage} />;
    case "leafy":
      return <Leafy v={v} stage={stage} />;
    case "root":
      return <Root v={v} stage={stage} />;
  }
}

const PHASE_ICON: Partial<Record<GrowthPhase, typeof Droplets>> = {
  plant: Droplets,
  prune: Scissors,
  dormant: Snowflake,
  harvest: ShoppingBasket,
  soil: Shovel,
};

export default function GrowthIllustration({ visual, phase, className }: { visual: PlantVisual; phase: GrowthPhase; className?: string }) {
  // Otsu bitkiler ağaçlardan küçük çizilir; karede daha iyi görünsünler diye büyütülür.
  const herbScale = visual.type === "upright" || visual.type === "leafy" || visual.type === "root" ? 1.3 : visual.shape === "berry" && visual.type === "trailing" ? 1.5 : 1;
  let scene: ReactNode;
  switch (phase) {
    case "soil":
      scene = <SoilScene />;
      break;
    case "seed":
      scene = <SeedScene v={visual} />;
      break;
    case "sprout":
      scene = (
        <Scale s={1.5}>
          <SproutAt x={120} />
        </Scale>
      );
      break;
    case "seedling":
      scene = <SeedlingScene />;
      break;
    case "thin":
      scene = <ThinScene />;
      break;
    case "plant":
      scene = (
        <>
          <Scale s={herbScale}>
            <PlantBody v={visual} stage="young" />
          </Scale>
          <Drops />
        </>
      );
      break;
    default:
      scene = (
        <Scale s={herbScale}>
          <PlantBody v={visual} stage={phase} />
        </Scale>
      );
  }
  const Icon = PHASE_ICON[phase];

  return (
    <div className={cn("relative overflow-hidden bg-[#F4F1E8]", className)} aria-hidden>
      <svg viewBox="0 0 240 160" className="block h-full w-full" preserveAspectRatio="xMidYMax meet">
        <circle cx={206} cy={30} r={13} fill="#F6DFA0" opacity={phase === "dormant" ? 0 : 0.9} />
        <Soil />
        {scene}
      </svg>
      {Icon && (
        <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-forest shadow-sm">
          <Icon size={15} />
        </span>
      )}
    </div>
  );
}
