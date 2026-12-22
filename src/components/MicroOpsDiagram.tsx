import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { CpuModelId } from '../types/microOps';
import { Modal } from './Modal';
import { DiagramZoomViewer } from './DiagramZoomViewer';

interface MicroOpsDiagramProps {
  model: CpuModelId;
  activeSignals?: string[];
  compact?: boolean;
}

function isGateActive(gate: string, activeSignals?: string[]): boolean {
  if (!activeSignals || activeSignals.length === 0) return false;
  const target = gate.toUpperCase();
  return activeSignals.some((s) => s.trim().toUpperCase() === target);
}

function GateCircle({
  cx,
  cy,
  label,
  labelX,
  labelY,
  anchor = 'middle',
  active,
}: {
  cx: number;
  cy: number;
  label: string;
  labelX: number;
  labelY: number;
  anchor?: 'start' | 'middle' | 'end';
  active: boolean;
}) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={active ? 5.5 : 4.2}
        fill={active ? '#0F766E' : '#FFFFFF'}
        stroke={active ? '#0F766E' : '#334155'}
        strokeWidth={active ? 2 : 1.5}
      />
      <text
        x={labelX}
        y={labelY}
        textAnchor={anchor}
        fontSize="10.5"
        fontWeight={active ? '800' : '700'}
        fill={active ? '#0F766E' : '#1E293B'}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {label}
      </text>
    </g>
  );
}

function BusCtrlSvg({ activeSignals = [] }: { activeSignals?: string[] }) {
  const on = (g: string) => isGateActive(g, activeSignals);
  const stroke = (g: string) => (on(g) ? '#0F766E' : '#334155');
  const sw = (g: string) => (on(g) ? 2.4 : 1.5);

  const busActive = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10', 'C11', 'C12'].some(on);

  return (
    <svg
      viewBox="0 0 280 510"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Single internal CPU bus diagram with control signals C1 through C12, CR, CW, Cadd, and Cxor"
    >
      <defs>
        <marker id="mo-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
        </marker>
        <marker id="mo-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E" />
        </marker>
      </defs>

      {/* Internal CPU Bus vertical bar */}
      <rect
        x="228"
        y="44"
        width="26"
        height="444"
        rx="4"
        fill={busActive ? '#CCFBF1' : '#E2E8F0'}
        stroke={busActive ? '#0F766E' : '#475569'}
        strokeWidth={busActive ? 2 : 1.5}
      />
      <text
        x="241"
        y="266"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill={busActive ? '#0F766E' : '#1E293B'}
        transform="rotate(-90 241 266)"
      >
        Internal CPU bus
      </text>

      {/* Control Unit */}
      <rect x="98" y="10" width="84" height="36" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
      <text x="140" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E293B">
        Control
      </text>
      <text x="140" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E293B">
        unit
      </text>

      {/* IR */}
      <rect x="108" y="72" width="64" height="28" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="140" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
        IR
      </text>
      {/* IR -> CU */}
      <line x1="140" y1="72" x2="140" y2="49" stroke="#334155" strokeWidth="1.5" markerEnd="url(#mo-arrow)" />
      {/* IR -> Bus (C1) */}
      <line
        x1="140"
        y1="59"
        x2="226"
        y2="59"
        stroke={stroke('C1')}
        strokeWidth={sw('C1')}
        markerEnd={on('C1') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={59} label="C1" labelX={202} labelY={50} active={on('C1')} />
      {/* Bus -> IR (C2) */}
      <line
        x1="228"
        y1="86"
        x2="175"
        y2="86"
        stroke={stroke('C2')}
        strokeWidth={sw('C2')}
        markerEnd={on('C2') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={86} label="C2" labelX={202} labelY={79} active={on('C2')} />

      {/* PC */}
      <rect x="108" y="130" width="64" height="28" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="140" y="148" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
        PC
      </text>
      {/* Bus -> PC (C3) */}
      <polyline
        points="228,116 140,116 140,127"
        fill="none"
        stroke={stroke('C3')}
        strokeWidth={sw('C3')}
        markerEnd={on('C3') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={116} label="C3" labelX={202} labelY={110} active={on('C3')} />
      {/* PC -> Bus (C4) */}
      <polyline
        points="140,158 140,172 225,172"
        fill="none"
        stroke={stroke('C4')}
        strokeWidth={sw('C4')}
        markerEnd={on('C4') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={172} label="C4" labelX={202} labelY={164} active={on('C4')} />

      {/* MAR */}
      <rect x="108" y="192" width="64" height="28" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="140" y="210" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
        MAR
      </text>
      {/* Bus -> MAR (C5) */}
      <line
        x1="228"
        y1="206"
        x2="175"
        y2="206"
        stroke={stroke('C5')}
        strokeWidth={sw('C5')}
        markerEnd={on('C5') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={206} label="C5" labelX={202} labelY={197} active={on('C5')} />
      {/* MAR -> Address lines */}
      <line
        x1="108"
        y1="206"
        x2="58"
        y2="206"
        stroke="#334155"
        strokeWidth="1.5"
        markerEnd="url(#mo-arrow)"
      />
      <text x="53" y="203" textAnchor="end" fontSize="9.5" fontWeight="600" fill="#475569">
        Address
      </text>
      <text x="53" y="214" textAnchor="end" fontSize="9.5" fontWeight="600" fill="#475569">
        lines
      </text>

      {/* MBR */}
      <rect x="108" y="256" width="64" height="32" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="140" y="276" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
        MBR
      </text>
      {/* Bus -> MBR (C6) */}
      <polyline
        points="228,242 140,242 140,253"
        fill="none"
        stroke={stroke('C6')}
        strokeWidth={sw('C6')}
        markerEnd={on('C6') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={242} label="C6" labelX={202} labelY={234} active={on('C6')} />
      {/* MBR -> Bus (C7) */}
      <polyline
        points="140,288 140,302 225,302"
        fill="none"
        stroke={stroke('C7')}
        strokeWidth={sw('C7')}
        markerEnd={on('C7') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={302} label="C7" labelX={202} labelY={294} active={on('C7')} />
      {/* MBR <-> Data lines (CW / CR) */}
      <line
        x1="108"
        y1="266"
        x2="58"
        y2="266"
        stroke={stroke('CW')}
        strokeWidth={sw('CW')}
        markerEnd={on('CW') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={84} cy={266} label="CW" labelX={84} labelY={257} active={on('CW')} />
      <line
        x1="58"
        y1="280"
        x2="105"
        y2="280"
        stroke={stroke('CR')}
        strokeWidth={sw('CR')}
        markerEnd={on('CR') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={84} cy={280} label="CR" labelX={84} labelY={294} active={on('CR')} />
      <text x="53" y="269" textAnchor="end" fontSize="9.5" fontWeight="600" fill="#475569">
        Data
      </text>
      <text x="53" y="280" textAnchor="end" fontSize="9.5" fontWeight="600" fill="#475569">
        lines
      </text>

      {/* AC */}
      <rect x="108" y="322" width="64" height="28" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="140" y="340" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
        AC
      </text>
      {/* Bus -> AC (C8) */}
      <polyline
        points="228,312 140,312 140,319"
        fill="none"
        stroke={stroke('C8')}
        strokeWidth={sw('C8')}
        markerEnd={on('C8') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={312} label="C8" labelX={202} labelY={326} active={on('C8')} />
      {/* AC -> Bus (C9) */}
      <polyline
        points="140,350 140,362 225,362"
        fill="none"
        stroke={stroke('C9')}
        strokeWidth={sw('C9')}
        markerEnd={on('C9') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={362} label="C9" labelX={202} labelY={355} active={on('C9')} />

      {/* Y */}
      <rect x="108" y="378" width="50" height="26" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="133" y="395" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
        Y
      </text>
      {/* Bus -> Y (C10) */}
      <line
        x1="228"
        y1="391"
        x2="161"
        y2="391"
        stroke={stroke('C10')}
        strokeWidth={sw('C10')}
        markerEnd={on('C10') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={391} label="C10" labelX={202} labelY={383} active={on('C10')} />

      {/* ALU */}
      <rect x="108" y="420" width="64" height="32" rx="3" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" />
      <text x="140" y="440" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
        ALU
      </text>
      {/* Y -> ALU hardwired */}
      <line x1="126" y1="404" x2="126" y2="417" stroke="#334155" strokeWidth="1.5" markerEnd="url(#mo-arrow)" />
      {/* Bus -> ALU (C11) */}
      <polyline
        points="228,412 154,412 154,417"
        fill="none"
        stroke={stroke('C11')}
        strokeWidth={sw('C11')}
        markerEnd={on('C11') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={412} label="C11" labelX={202} labelY={426} active={on('C11')} />

      {/* ALU function signals (Cadd, Cxor, Cnot, Csub) */}
      <line
        x1="62"
        y1="426"
        x2="105"
        y2="426"
        stroke={stroke('Cadd')}
        strokeWidth={sw('Cadd')}
        markerEnd={on('Cadd') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <text
        x="57"
        y="429"
        textAnchor="end"
        fontSize="10"
        fontWeight={on('Cadd') ? '800' : '600'}
        fill={on('Cadd') ? '#0F766E' : '#334155'}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        Cadd
      </text>
      <line
        x1="62"
        y1="440"
        x2="105"
        y2="440"
        stroke={stroke('Cxor')}
        strokeWidth={sw('Cxor')}
        markerEnd={on('Cxor') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <text
        x="57"
        y="443"
        textAnchor="end"
        fontSize="10"
        fontWeight={on('Cxor') ? '800' : '600'}
        fill={on('Cxor') ? '#0F766E' : '#334155'}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        Cxor
      </text>
      {(on('Cnot') || on('Csub')) && (
        <text
          x="57"
          y="456"
          textAnchor="end"
          fontSize="9.5"
          fontWeight="800"
          fill="#0F766E"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        >
          {[on('Cnot') ? 'Cnot' : '', on('Csub') ? 'Csub' : ''].filter(Boolean).join(' ')}
        </text>
      )}

      {/* Z */}
      <rect x="108" y="468" width="50" height="26" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="133" y="485" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
        Z
      </text>
      {/* ALU -> Z hardwired */}
      <line x1="133" y1="452" x2="133" y2="465" stroke="#334155" strokeWidth="1.5" markerEnd="url(#mo-arrow)" />
      {/* Z -> Bus (C12) */}
      <line
        x1="158"
        y1="481"
        x2="225"
        y2="481"
        stroke={stroke('C12')}
        strokeWidth={sw('C12')}
        markerEnd={on('C12') ? 'url(#mo-arrow-teal)' : 'url(#mo-arrow)'}
      />
      <GateCircle cx={202} cy={481} label="C12" labelX={202} labelY={472} active={on('C12')} />
    </svg>
  );
}

function BusGprSvg() {
  const regs: { name: string; y: number; h?: number; bidir?: boolean; ext?: 'addr' | 'data' }[] = [
    { name: 'IR', y: 66, bidir: true },
    { name: 'PC', y: 112, bidir: true },
    { name: 'R0', y: 158, bidir: true },
    { name: 'R1', y: 204, bidir: true },
    { name: 'SP', y: 250, bidir: true },
    { name: 'MAR', y: 296, ext: 'addr' },
    { name: 'MBR', y: 342, bidir: true, ext: 'data' },
  ];

  return (
    <svg
      viewBox="0 0 280 510"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Single internal CPU bus diagram with general purpose registers R0, R1, SP, MAR, MBR, Y, ALU, and Z"
    >
      <defs>
        <marker id="gpr-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
        </marker>
      </defs>

      {/* Internal CPU Bus */}
      <rect x="224" y="44" width="26" height="444" rx="4" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
      <text
        x="237"
        y="266"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#1E293B"
        transform="rotate(-90 237 266)"
      >
        Internal CPU bus
      </text>

      {/* Control Unit */}
      <rect x="96" y="10" width="82" height="34" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
      <text x="137" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E293B">
        Control Unit
      </text>
      <line x1="137" y1="66" x2="137" y2="47" stroke="#334155" strokeWidth="1.5" markerEnd="url(#gpr-arrow)" />

      {/* Registers */}
      {regs.map((r) => (
        <g key={r.name}>
          <rect x="104" y={r.y} width="66" height={r.h ?? 28} rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
          <text x="137" y={r.y + 18} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
            {r.name}
          </text>
          {r.bidir ? (
            <>
              <line x1="173" y1={r.y + 9} x2="221" y2={r.y + 9} stroke="#334155" strokeWidth="1.4" markerEnd="url(#gpr-arrow)" />
              <line x1="221" y1={r.y + 19} x2="173" y2={r.y + 19} stroke="#334155" strokeWidth="1.4" markerEnd="url(#gpr-arrow)" />
            </>
          ) : (
            <line x1="224" y1={r.y + 14} x2="173" y2={r.y + 14} stroke="#334155" strokeWidth="1.4" markerEnd="url(#gpr-arrow)" />
          )}
          {r.ext === 'addr' && (
            <>
              <line x1="104" y1={r.y + 14} x2="54" y2={r.y + 14} stroke="#334155" strokeWidth="1.5" markerEnd="url(#gpr-arrow)" />
              <text x="49" y={r.y + 11} textAnchor="end" fontSize="9.5" fontWeight="600" fill="#475569">
                Address
              </text>
              <text x="49" y={r.y + 22} textAnchor="end" fontSize="9.5" fontWeight="600" fill="#475569">
                lines
              </text>
            </>
          )}
          {r.ext === 'data' && (
            <>
              <line
                x1="101"
                y1={r.y + 14}
                x2="57"
                y2={r.y + 14}
                stroke="#334155"
                strokeWidth="1.5"
                markerStart="url(#gpr-arrow)"
                markerEnd="url(#gpr-arrow)"
              />
              <text x="49" y={r.y + 11} textAnchor="end" fontSize="9.5" fontWeight="600" fill="#475569">
                Data
              </text>
              <text x="49" y={r.y + 22} textAnchor="end" fontSize="9.5" fontWeight="600" fill="#475569">
                lines
              </text>
            </>
          )}
        </g>
      ))}

      {/* Y */}
      <rect x="104" y="388" width="52" height="24" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="130" y="404" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E293B">
        Y
      </text>
      <line x1="224" y1="400" x2="159" y2="400" stroke="#334155" strokeWidth="1.4" markerEnd="url(#gpr-arrow)" />

      {/* ALU */}
      <rect x="104" y="424" width="66" height="30" rx="3" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" />
      <text x="137" y="443" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E293B">
        ALU
      </text>
      <line x1="122" y1="412" x2="122" y2="421" stroke="#334155" strokeWidth="1.4" markerEnd="url(#gpr-arrow)" />
      <polyline points="224,416 154,416 154,421" fill="none" stroke="#334155" strokeWidth="1.4" markerEnd="url(#gpr-arrow)" />

      {/* Z */}
      <rect x="104" y="466" width="52" height="24" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <text x="130" y="482" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E293B">
        Z
      </text>
      <line x1="130" y1="454" x2="130" y2="463" stroke="#334155" strokeWidth="1.4" markerEnd="url(#gpr-arrow)" />
      <line x1="156" y1="478" x2="221" y2="478" stroke="#334155" strokeWidth="1.4" markerEnd="url(#gpr-arrow)" />
    </svg>
  );
}

export function MicroOpsDiagram({
  model,
  activeSignals = [],
  compact = false,
}: MicroOpsDiagramProps) {
  const [zoomOpen, setZoomOpen] = useState(false);

  const title =
    model === 'bus-ctrl'
      ? 'Single-Bus CPU (C1–C12)'
      : 'Single-Bus CPU (R0, R1, SP)';

  return (
    <div className="rounded-xl border border-[#E6E2D8] bg-[#FAF8F5] p-2.5 sm:p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold text-[#475569] leading-tight">
          {title}
        </p>
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#E6E2D8] bg-white px-2 py-1 text-[11px] font-semibold text-[#0F766E] transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
        >
          <Maximize2 className="h-3 w-3" />
          <span>Zoom</span>
        </button>
      </div>

      <button
        type="button"
        onClick={() => setZoomOpen(true)}
        aria-label={`Inspect ${title} diagram`}
        className={`mx-auto block w-full cursor-zoom-in rounded-lg border border-[#E6E2D8] bg-white p-1.5 transition-colors hover:border-[#0F766E] ${
          compact ? 'max-w-[220px]' : 'max-w-[260px]'
        }`}
      >
        {model === 'bus-ctrl' ? (
          <BusCtrlSvg activeSignals={activeSignals} />
        ) : (
          <BusGprSvg />
        )}
      </button>

      {model === 'bus-ctrl' && activeSignals.length > 0 && (
        <p className="mt-2 text-center font-mono text-[10.5px] font-semibold text-[#0F766E]">
          Active: {activeSignals.join(', ')}
        </p>
      )}

      <Modal
        open={zoomOpen}
        title={title}
        onClose={() => setZoomOpen(false)}
        maxWidthClass="max-w-3xl"
      >
        <DiagramZoomViewer
          open={zoomOpen}
          diagramKey={`${model}-${activeSignals.join(',')}`}
        >
          <div className="mx-auto max-w-[340px] rounded-lg bg-white p-3">
            {model === 'bus-ctrl' ? (
              <BusCtrlSvg activeSignals={activeSignals} />
            ) : (
              <BusGprSvg />
            )}
          </div>
        </DiagramZoomViewer>
      </Modal>
    </div>
  );
}
