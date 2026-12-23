import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { Modal } from './Modal';
import { DiagramZoomViewer } from './DiagramZoomViewer';

export const DIAGRAM_IDS = [
  // Lecture 1
  'l1-structure-cu-quiz',
  'l1-structure-cpu-quiz',
  'l1-functional-view',
  'l1-amdahl-curves',
  // Lecture 2
  'l2-hw-sw-programming',
  'l2-cpu-registers',
  'l2-hypo-bits-ruler',
  'l2-hypo-formats',
  'l2-hypo-memory-init',
  'l2-inst-cycle-state-neutral',
  'l2-inst-cycle-state-int',
  'l2-inst-cycle-flow-int',
  'l2-program-timing',
  // Lecture 3
  'l3-seq-interrupts',
  'l3-nested-interrupts',
  'l3-module-cpu',
  'l3-module-memory',
  'l3-module-io',
  'l3-bus-scheme',
  'l3-inst-16bit-format',
  'l3-shift-rotate',
  'l3-stack-lifo',
  // Lecture 4–5
  'l45-lang-hierarchy',
  'l45-compiler-paths',
  'l45-build-pipeline',
  'l45-alignment-endian',
  // Lecture 6
  'l6-addr-immediate',
  'l6-addr-direct',
  'l6-addr-indirect',
  'l6-addr-multilevel',
  'l6-addr-register',
  'l6-addr-reg-indirect',
  'l6-addr-displacement',
  'l6-addr-pre-post',
  'l6-addr-stack',
  // Lecture 7
  'l7-memory-hierarchy',
  'l7-memory-hierarchy-tiers',
  'l7-locality-clusters',
  'l7-cache-concept',
  'l7-cache-multilevel',
  'l7-cache-read-flowchart',
  'l7-cache-org',
  'l7-tav-graph',
  // Lectures 8 & 9
  'l89-direct-tiny',
  'l89-direct-hex',
  'l89-assoc-format',
  'l89-setassoc-format',
  'l89-multilevel',
  // Lecture 10
  'l10-hierarchy',
  'l10-icc-flowchart',
  'l10-cu-model',
  'l10-single-bus',
  'l10-single-bus-masked',
  'l10-hardwired',
] as const;

export type DiagramId = (typeof DIAGRAM_IDS)[number];

interface DiagramFigureProps {
  diagramId: string;
  caption?: string;
}

const TEAL = '#0F766E';
const TEAL_SOFT = '#F0FDFA';
const TEAL_BORDER = '#99F6E4';
const SLATE = '#1E293B';
const MUTED = '#475569';
const LIGHT = '#64748B';
const SAND = '#FAF8F5';
const SAND_ALT = '#F1EDE4';
const BORDER = '#D6D0C4';
const AMBER = '#B45309';
const AMBER_SOFT = '#FFFBEB';
const ROSE = '#BE123C';
const ROSE_SOFT = '#FFF1F2';

function ArrowDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      <marker
        id={`${idPrefix}-arrow`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={MUTED} />
      </marker>
      <marker
        id={`${idPrefix}-arrow-teal`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={TEAL} />
      </marker>
      <marker
        id={`${idPrefix}-arrow-rose`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={ROSE} />
      </marker>
    </defs>
  );
}

function renderDiagramSvg(id: string, prefix: string): React.ReactNode {
  const arr = `url(#${prefix}-arrow)`;
  const arrT = `url(#${prefix}-arrow-teal)`;
  const arrR = `url(#${prefix}-arrow-rose)`;

  switch (id) {
    // ==================== LECTURE 1 ====================
    case 'l1-structure-cu-quiz':
      return (
        <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Control Unit nested structural breakdown diagram">
          <ArrowDefs idPrefix={prefix} />
          {/* Outer Computer */}
          <circle cx="95" cy="110" r="68" fill={SAND} stroke={BORDER} strokeWidth="2" />
          <text x="95" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>Computer</text>
          <circle cx="70" cy="100" r="21" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <text x="70" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>CPU</text>
          <circle cx="120" cy="100" r="21" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
          <text x="120" y="104" textAnchor="middle" fontSize="9" fill={SLATE}>MM</text>
          <circle cx="95" cy="138" r="20" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.2" />
          <text x="95" y="142" textAnchor="middle" fontSize="9" fill={SLATE}>I/O</text>

          {/* Zoom lines to CPU */}
          <line x1="76" y1="79" x2="215" y2="34" stroke={LIGHT} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="76" y1="121" x2="215" y2="186" stroke={LIGHT} strokeWidth="1" strokeDasharray="3 3" />

          {/* CPU circle */}
          <circle cx="265" cy="110" r="78" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
          <text x="265" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>CPU</text>
          <circle cx="233" cy="96" r="23" fill="#ECFDF5" stroke="#059669" strokeWidth="1.2" />
          <text x="233" y="100" textAnchor="middle" fontSize="9" fill={SLATE}>Regs</text>
          <circle cx="297" cy="96" r="23" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
          <text x="297" y="100" textAnchor="middle" fontSize="9" fill={SLATE}>ALU</text>
          <circle cx="265" cy="147" r="25" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="265" y="145" textAnchor="middle" fontSize="9" fontWeight="700" fill={TEAL}>Control</text>
          <text x="265" y="156" textAnchor="middle" fontSize="9" fontWeight="700" fill={TEAL}>Unit</text>

          {/* Zoom lines to CU */}
          <line x1="283" y1="128" x2="405" y2="32" stroke={TEAL} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="283" y1="166" x2="405" y2="188" stroke={TEAL} strokeWidth="1.2" strokeDasharray="3 3" />

          {/* CU zoomed with 3 masked components */}
          <circle cx="465" cy="110" r="82" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="465" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL}>Control Unit</text>
          <circle cx="430" cy="94" r="25" fill="#fff" stroke={TEAL} strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="430" y="98" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEAL}>?</text>
          <circle cx="498" cy="108" r="27" fill="#fff" stroke={TEAL} strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="498" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEAL}>?</text>
          <circle cx="458" cy="154" r="25" fill="#fff" stroke={TEAL} strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="458" y="158" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEAL}>?</text>
        </svg>
      );

    case 'l1-structure-cpu-quiz':
      return (
        <svg viewBox="0 0 520 210" className="h-auto w-full" role="img" aria-label="Computer top-level structure zooming into the CPU">
          <ArrowDefs idPrefix={prefix} />
          <circle cx="115" cy="105" r="76" fill={SAND} stroke={BORDER} strokeWidth="2" />
          <text x="115" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>Computer</text>
          <circle cx="80" cy="92" r="25" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="80" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill={TEAL}>CPU</text>
          <circle cx="148" cy="92" r="25" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.3" />
          <text x="148" y="96" textAnchor="middle" fontSize="9" fill={SLATE}>Memory</text>
          <circle cx="115" cy="120" r="20" fill="#ECFDF5" stroke="#059669" strokeWidth="1.2" />
          <text x="115" y="123" textAnchor="middle" fontSize="8" fill={SLATE}>Bus</text>
          <circle cx="115" cy="154" r="21" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.2" />
          <text x="115" y="158" textAnchor="middle" fontSize="9" fill={SLATE}>I/O</text>

          <line x1="94" y1="71" x2="292" y2="22" stroke={TEAL} strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="94" y1="113" x2="292" y2="188" stroke={TEAL} strokeWidth="1.3" strokeDasharray="4 3" />

          <circle cx="378" cy="105" r="88" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="378" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill={TEAL}>CPU (4 Sub-units)</text>
          <circle cx="337" cy="84" r="26" fill="#fff" stroke={TEAL} strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="337" y="88" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEAL}>?</text>
          <circle cx="419" cy="84" r="26" fill="#fff" stroke={TEAL} strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="419" y="88" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEAL}>?</text>
          <circle cx="378" cy="118" r="23" fill="#fff" stroke={TEAL} strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="378" y="122" textAnchor="middle" fontSize="12" fontWeight="700" fill={TEAL}>?</text>
          <circle cx="378" cy="160" r="25" fill="#fff" stroke={TEAL} strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="378" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEAL}>?</text>
        </svg>
      );

    case 'l1-functional-view':
      return (
        <svg viewBox="0 0 540 245" className="h-auto w-full" role="img" aria-label="Functional view of a computer showing Data Movement, Control, Data Storage, and Data Processing">
          <ArrowDefs idPrefix={prefix} />
          {/* Outer Operating Environment arrows */}
          <text x="64" y="88" textAnchor="middle" fontSize="10" fontWeight="600" fill={LIGHT}>Operating</text>
          <text x="64" y="100" textAnchor="middle" fontSize="10" fontWeight="600" fill={LIGHT}>Env. / I/O</text>
          <line x1="115" y1="110" x2="22" y2="110" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <line x1="22" y1="138" x2="115" y2="138" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />

          {/* Data Movement Apparatus */}
          <circle cx="165" cy="124" r="46" fill={SAND} stroke={SLATE} strokeWidth="1.8" />
          <text x="165" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>Data</text>
          <text x="165" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>Movement</text>
          <text x="165" y="140" textAnchor="middle" fontSize="10.5" fill={MUTED}>Apparatus</text>

          {/* Arrows between Movement and Control */}
          <line x1="274" y1="110" x2="213" y2="110" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <line x1="213" y1="138" x2="274" y2="138" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />

          {/* Control Mechanism */}
          <circle cx="322" cy="124" r="46" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="322" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL}>Control</text>
          <text x="322" y="134" textAnchor="middle" fontSize="11" fontWeight="600" fill={TEAL}>Mechanism</text>

          {/* Arrows to Data Storage Facility */}
          <line x1="358" y1="95" x2="419" y2="62" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <line x1="427" y1="84" x2="366" y2="116" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />

          {/* Data Storage Facility */}
          <circle cx="465" cy="58" r="44" fill={SAND} stroke={SLATE} strokeWidth="1.8" />
          <text x="465" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>Data</text>
          <text x="465" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>Storage</text>
          <text x="465" y="74" textAnchor="middle" fontSize="10.5" fill={MUTED}>Facility</text>

          {/* Arrows to Data Processing Facility */}
          <line x1="364" y1="136" x2="424" y2="167" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <line x1="418" y1="188" x2="357" y2="155" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />

          {/* Data Processing Facility */}
          <circle cx="465" cy="188" r="44" fill={SAND} stroke={SLATE} strokeWidth="1.8" />
          <text x="465" y="176" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>Data</text>
          <text x="465" y="190" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>Processing</text>
          <text x="465" y="204" textAnchor="middle" fontSize="10.5" fill={MUTED}>Facility</text>
        </svg>
      );

    case 'l1-amdahl-curves': {
      const plotX = (n: number) => 70 + (Math.log10(n) / 3) * 430;
      const plotY = (s: number) => 205 - (s / 20) * 180;
      const buildPath = (f: number) => {
        const pts: string[] = [];
        for (let i = 0; i <= 60; i++) {
          const n = Math.pow(10, (i / 60) * 3);
          const s = 1 / (1 - f + f / n);
          pts.push(`${i === 0 ? 'M' : 'L'} ${plotX(n).toFixed(1)} ${plotY(s).toFixed(1)}`);
        }
        return pts.join(' ');
      };
      return (
        <svg viewBox="0 0 540 245" className="h-auto w-full" role="img" aria-label="Amdahl's Law speedup curves for f = 0.5, 0.75, 0.90, and 0.95">
          {/* Gridlines */}
          {[5, 10, 15, 20].map((v) => (
            <g key={v}>
              <line x1="70" y1={plotY(v)} x2="500" y2={plotY(v)} stroke={SAND_ALT} strokeWidth="1" />
              <text x="60" y={plotY(v) + 4} textAnchor="end" fontSize="10" fill={MUTED} fontFamily="monospace">{v}</text>
            </g>
          ))}
          {[1, 10, 100, 1000].map((n) => (
            <g key={n}>
              <line x1={plotX(n)} y1="25" x2={plotX(n)} y2="205" stroke={SAND_ALT} strokeWidth="1" />
              <text x={plotX(n)} y="220" textAnchor="middle" fontSize="10" fill={MUTED} fontFamily="monospace">{n}</text>
            </g>
          ))}
          {/* Axes */}
          <rect x="70" y="25" width="430" height="180" fill="none" stroke={SLATE} strokeWidth="1.5" />
          <text x="285" y="238" textAnchor="middle" fontSize="11" fontWeight="600" fill={SLATE}>Number of Processors (N, log scale)</text>
          <text x="20" y="115" textAnchor="middle" fontSize="11" fontWeight="600" fill={SLATE} transform="rotate(-90 20 115)">Speedup</text>
          {/* Curves */}
          <path d={buildPath(0.95)} fill="none" stroke={TEAL} strokeWidth="2.5" />
          <text x="415" y={plotY(17.9) - 6} fontSize="11" fontWeight="700" fill={TEAL}>f = 0.95</text>

          <path d={buildPath(0.9)} fill="none" stroke="#0284C7" strokeWidth="2" />
          <text x="415" y={plotY(9.8) - 6} fontSize="11" fontWeight="700" fill="#0284C7">f = 0.90</text>

          <path d={buildPath(0.75)} fill="none" stroke={AMBER} strokeWidth="2" strokeDasharray="6 3" />
          <text x="415" y={plotY(3.96) - 6} fontSize="11" fontWeight="700" fill={AMBER}>f = 0.75</text>

          <path d={buildPath(0.5)} fill="none" stroke={LIGHT} strokeWidth="2" strokeDasharray="3 3" />
          <text x="415" y={plotY(1.99) - 6} fontSize="11" fontWeight="700" fill={MUTED}>f = 0.50</text>
        </svg>
      );
    }

    // ==================== LECTURE 2 ====================
    case 'l2-hw-sw-programming':
      return (
        <svg viewBox="0 0 540 235" className="h-auto w-full" role="img" aria-label="Comparison of Hardwired vs Software programming diagrams">
          <ArrowDefs idPrefix={prefix} />
          {/* Top: Hardwired */}
          <text x="16" y="34" fontSize="11" fontWeight="700" fill={AMBER}>Hardwired (H/W)</text>
          <text x="16" y="48" fontSize="9.5" fill={MUTED}>Special-purpose</text>
          <line x1="128" y1="36" x2="176" y2="36" stroke={MUTED} strokeWidth="2" markerEnd={arr} />
          <text x="152" y="29" textAnchor="middle" fontSize="9.5" fill={MUTED}>Data</text>
          <rect x="180" y="14" width="195" height="44" rx="6" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.6" />
          <text x="277" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Sequence of arithmetic</text>
          <text x="277" y="47" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>&amp; logic functions</text>
          <line x1="375" y1="36" x2="428" y2="36" stroke={MUTED} strokeWidth="2" markerEnd={arr} />
          <text x="401" y="29" textAnchor="middle" fontSize="9.5" fill={MUTED}>Results</text>

          <line x1="14" y1="74" x2="526" y2="74" stroke={BORDER} strokeWidth="1.2" strokeDasharray="5 4" />

          {/* Bottom: Software */}
          <text x="16" y="140" fontSize="11" fontWeight="700" fill={TEAL}>Software (S/W)</text>
          <text x="16" y="154" fontSize="9.5" fill={MUTED}>General-purpose</text>
          <text x="16" y="166" fontSize="9.5" fill={MUTED}>(CPU = CU + ALU)</text>

          <text x="277" y="96" textAnchor="middle" fontSize="10" fontWeight="600" fill={TEAL}>Instruction codes</text>
          <line x1="277" y1="101" x2="277" y2="119" stroke={TEAL} strokeWidth="2" markerEnd={arrT} />
          <rect x="195" y="122" width="165" height="34" rx="6" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.6" />
          <text x="277" y="143" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>Instruction Interpreter</text>
          <line x1="277" y1="156" x2="277" y2="177" stroke={TEAL} strokeWidth="2" markerEnd={arrT} />
          <text x="328" y="170" fontSize="9.5" fontWeight="600" fill={TEAL}>Control signals</text>

          <line x1="128" y1="202" x2="176" y2="202" stroke={MUTED} strokeWidth="2" markerEnd={arr} />
          <text x="152" y="195" textAnchor="middle" fontSize="9.5" fill={MUTED}>Data</text>
          <rect x="180" y="180" width="195" height="44" rx="6" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.6" />
          <text x="277" y="199" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>General-purpose ALU</text>
          <text x="277" y="213" textAnchor="middle" fontSize="10" fill={MUTED}>configured by control signals</text>
          <line x1="375" y1="202" x2="428" y2="202" stroke={MUTED} strokeWidth="2" markerEnd={arr} />
          <text x="401" y="195" textAnchor="middle" fontSize="9.5" fill={MUTED}>Results</text>

          <rect x="404" y="96" width="122" height="58" rx="6" fill={SAND} stroke={BORDER} strokeWidth="1.2" />
          <text x="465" y="114" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={SLATE}>Sequence of codes</text>
          <text x="465" y="128" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={SLATE}>= Software</text>
          <text x="465" y="142" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={TEAL}>Program</text>
        </svg>
      );

    case 'l2-cpu-registers':
      return (
        <svg viewBox="0 0 540 245" className="h-auto w-full" role="img" aria-label="Top-level CPU registers connected via System Bus to Main Memory and I/O Module">
          <ArrowDefs idPrefix={prefix} />
          {/* CPU box */}
          <rect x="18" y="24" width="215" height="128" rx="8" fill={SAND} stroke={SLATE} strokeWidth="1.8" />
          <text x="125" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>CPU</text>
          {[
            { x: 34, y: 38, label: 'PC' },
            { x: 34, y: 74, label: 'IR' },
            { x: 132, y: 36, label: 'MAR' },
            { x: 132, y: 66, label: 'MBR' },
            { x: 132, y: 96, label: 'I/O AR' },
            { x: 132, y: 124, label: 'I/O BR' },
          ].map((r) => (
            <g key={r.label}>
              <rect x={r.x} y={r.y} width="84" height="22" rx="4" fill="#fff" stroke={TEAL} strokeWidth="1.4" />
              <text x={r.x + 42} y={r.y + 15} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill={SLATE}>{r.label}</text>
            </g>
          ))}
          <polygon points="34,110 68,110 76,122 84,110 118,110 108,142 44,142" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.4" />
          <text x="76" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={TEAL}>ALU / EU</text>

          {/* I/O Module */}
          <rect x="18" y="176" width="215" height="58" rx="8" fill={SAND} stroke={SLATE} strokeWidth="1.8" />
          <text x="125" y="193" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>I/O Module</text>
          <rect x="112" y="200" width="90" height="26" rx="3" fill="#fff" stroke={BORDER} strokeWidth="1.3" />
          <text x="157" y="217" textAnchor="middle" fontSize="10" fill={MUTED}>Buffers</text>

          {/* System Bus spine */}
          <line x1="292" y1="86" x2="292" y2="205" stroke={SLATE} strokeWidth="4" />
          <line x1="233" y1="86" x2="292" y2="86" stroke={SLATE} strokeWidth="2.5" markerStart={arr} />
          <line x1="292" y1="115" x2="354" y2="115" stroke={SLATE} strokeWidth="2.5" markerEnd={arr} />
          <line x1="233" y1="205" x2="292" y2="205" stroke={SLATE} strokeWidth="2.5" markerStart={arr} />
          <text x="292" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>System Bus</text>

          {/* Main Memory */}
          <rect x="358" y="24" width="160" height="210" rx="6" fill={SAND} stroke={SLATE} strokeWidth="1.8" />
          <text x="438" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>Main Memory</text>
          {[46, 68, 90, 126, 148, 170, 192].map((y, i) => (
            <g key={y}>
              <line x1="358" y1={y} x2="518" y2={y} stroke={BORDER} strokeWidth="1" />
              {i < 2 && <text x="438" y={y + 15} textAnchor="middle" fontSize="10" fill={TEAL} fontWeight="600">Instruction</text>}
              {i >= 3 && i < 6 && <text x="438" y={y + 15} textAnchor="middle" fontSize="10" fill={AMBER} fontWeight="600">Data</text>}
            </g>
          ))}
          <text x="524" y="38" fontSize="9.5" fontFamily="monospace" fill={LIGHT}>0</text>
          <text x="524" y="54" fontSize="9.5" fontFamily="monospace" fill={LIGHT}>1</text>
          <text x="524" y="226" fontSize="9.5" fontFamily="monospace" fill={LIGHT}>n−1</text>
        </svg>
      );

    case 'l2-hypo-bits-ruler':
      return (
        <svg viewBox="0 0 540 154" className="h-auto w-full" role="img" aria-label="16-bit word bit-position ruler (bits 0 through 15)">
          <text x="270" y="19" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>16-Bit Word Layout (Bit Positions 0 … 15)</text>
          {/* Top grouping ruler: bit 0 | bits 1–15 */}
          <text x="45" y="38" textAnchor="middle" fontSize="8.5" fill={MUTED}>1 bit</text>
          <line x1="30" y1="43" x2="58" y2="43" stroke={LIGHT} strokeWidth="1.3" />
          <text x="285" y="38" textAnchor="middle" fontSize="8.5" fill={MUTED}>bits 1–15 (15 bits)</text>
          <line x1="62" y1="43" x2="510" y2="43" stroke={LIGHT} strokeWidth="1.3" />
          {Array.from({ length: 16 }).map((_, i) => (
            <g key={i}>
              <rect
                x={30 + i * 30}
                y="66"
                width="30"
                height="34"
                fill="#FFFFFF"
                stroke={SLATE}
                strokeWidth="1.2"
              />
              <text x={45 + i * 30} y="60" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill={MUTED}>{i}</text>
              <text x={45 + i * 30} y="87" textAnchor="middle" fontSize="10" fontFamily="monospace" fill={LIGHT}>?</text>
            </g>
          ))}
          {/* Bottom grouping ruler: bits 0–3 | bits 4–15 */}
          <line x1="30" y1="115" x2="148" y2="115" stroke={AMBER} strokeWidth="1.6" />
          <text x="90" y="134" textAnchor="middle" fontSize="10" fontWeight="600" fill={AMBER}>bits 0–3 (4 bits)</text>
          <line x1="152" y1="115" x2="510" y2="115" stroke={TEAL} strokeWidth="1.6" />
          <text x="330" y="134" textAnchor="middle" fontSize="10" fontWeight="600" fill={TEAL}>bits 4–15 (12 bits)</text>
        </svg>
      );

    case 'l2-hypo-formats':
      return (
        <svg viewBox="0 0 540 172" className="h-auto w-full" role="img" aria-label="Hypothetical 16-bit machine instruction and integer formats">
          {/* Instruction Format */}
          <text x="270" y="21" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>Instruction Format (16 bits)</text>
          <text x="50" y="40" textAnchor="start" fontSize="10" fontFamily="monospace" fill={MUTED}>0</text>
          <text x="165" y="40" textAnchor="end" fontSize="10" fontFamily="monospace" fill={MUTED}>3</text>
          <text x="175" y="40" textAnchor="start" fontSize="10" fontFamily="monospace" fill={MUTED}>4</text>
          <text x="490" y="40" textAnchor="end" fontSize="10" fontFamily="monospace" fill={MUTED}>15</text>
          <rect x="46" y="45" width="124" height="34" fill={AMBER_SOFT} stroke={SLATE} strokeWidth="1.5" />
          <text x="108" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>Opcode (4 bits)</text>
          <rect x="170" y="45" width="324" height="34" fill={TEAL_SOFT} stroke={SLATE} strokeWidth="1.5" />
          <text x="332" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEAL}>Address (12 bits)</text>

          {/* Integer Format */}
          <text x="270" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>Integer Format (16 bits)</text>
          <text x="62" y="128" textAnchor="middle" fontSize="10" fontFamily="monospace" fill={MUTED}>0</text>
          <text x="83" y="128" textAnchor="start" fontSize="10" fontFamily="monospace" fill={MUTED}>1</text>
          <text x="490" y="128" textAnchor="end" fontSize="10" fontFamily="monospace" fill={MUTED}>15</text>
          <rect x="46" y="133" width="32" height="32" fill={ROSE_SOFT} stroke={SLATE} strokeWidth="1.5" />
          <text x="62" y="153" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ROSE}>S</text>
          <rect x="78" y="133" width="416" height="32" fill={SAND} stroke={SLATE} strokeWidth="1.5" />
          <text x="286" y="153" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>Magnitude (15 bits)</text>
        </svg>
      );

    case 'l2-hypo-memory-init':
      return (
        <svg viewBox="0 0 540 165" className="h-auto w-full" role="img" aria-label="Initial memory and register state for Load 940, Add 941, Store 941 trace">
          {/* Memory column */}
          <rect x="28" y="28" width="210" height="126" rx="6" fill={SAND} stroke={SLATE} strokeWidth="1.5" />
          <text x="133" y="19" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>Initial Memory Contents</text>
          {[
            { addr: '300', val: '1940', note: 'Load 940', y: 40 },
            { addr: '301', val: '5941', note: 'Add 941', y: 63 },
            { addr: '302', val: '2941', note: 'Store 941', y: 86 },
            { addr: '940', val: '0003', note: 'data', y: 112 },
            { addr: '941', val: '0002', note: 'data', y: 133 },
          ].map((row) => (
            <g key={row.addr}>
              <text x="42" y={row.y + 11} fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>{row.addr}</text>
              <rect x="76" y={row.y - 2} width="76" height="19" fill="#fff" stroke={BORDER} strokeWidth="1" />
              <text x="114" y={row.y + 11} textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill={SLATE}>{row.val}</text>
              <text x="164" y={row.y + 11} fontSize="10" fill={LIGHT}>{row.note}</text>
            </g>
          ))}
          <text x="114" y="109" textAnchor="middle" fontSize="10" fill={LIGHT}>⋮</text>

          {/* CPU initial state */}
          <rect x="275" y="28" width="235" height="126" rx="6" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.5" />
          <text x="392" y="19" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEAL}>Opcodes &amp; Start State</text>
          <text x="295" y="54" fontSize="10.5" fontFamily="monospace" fill={SLATE}>0001 (1) = Load AC from mem</text>
          <text x="295" y="72" fontSize="10.5" fontFamily="monospace" fill={SLATE}>0010 (2) = Store AC to mem</text>
          <text x="295" y="90" fontSize="10.5" fontFamily="monospace" fill={SLATE}>0101 (5) = Add to AC from mem</text>
          <line x1="290" y1="104" x2="494" y2="104" stroke={TEAL_BORDER} strokeWidth="1" />
          <text x="295" y="124" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={TEAL}>Start: PC = 300</text>
          <text x="295" y="142" fontSize="10" fill={MUTED}>Each instruction = 1 Fetch + 1 Execute</text>
        </svg>
      );

    case 'l2-inst-cycle-state-neutral':
      return (
        <svg viewBox="0 0 560 215" className="h-auto w-full" role="img" aria-label="Instruction Cycle State Diagram showing two operation rows">
          <ArrowDefs idPrefix={prefix} />
          {/* Top row container */}
          <rect x="22" y="24" width="440" height="72" rx="8" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.4" />
          <text x="34" y="17" fontSize="10.5" fontWeight="700" fill={AMBER}>Top Row (Row A)</text>
          {/* Bottom row container */}
          <rect x="22" y="114" width="440" height="72" rx="8" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.4" />
          <text x="34" y="109" fontSize="10.5" fontWeight="700" fill={TEAL}>Bottom Row (Row B)</text>

          {/* Top nodes */}
          {[
            { x: 74, t1: 'Instruction', t2: 'fetch' },
            { x: 242, t1: 'Operand', t2: 'fetch' },
            { x: 406, t1: 'Operand', t2: 'store' },
          ].map((n) => (
            <g key={n.t1 + n.t2}>
              <circle cx={n.x} cy="60" r="27" fill="#fff" stroke={SLATE} strokeWidth="1.5" />
              <text x={n.x} y="57" textAnchor="middle" fontSize="9" fontWeight="700" fill={SLATE}>{n.t1}</text>
              <text x={n.x} y="69" textAnchor="middle" fontSize="9" fontWeight="700" fill={SLATE}>{n.t2}</text>
            </g>
          ))}
          {/* Bottom nodes */}
          {[
            { x: 74, t1: 'Inst. addr.', t2: 'calc.' },
            { x: 158, t1: 'Inst. op.', t2: 'decode' },
            { x: 242, t1: 'Operand', t2: 'addr. calc.' },
            { x: 324, t1: 'Data', t2: 'Operation' },
            { x: 406, t1: 'Operand', t2: 'addr. calc.' },
          ].map((n, idx) => (
            <g key={idx}>
              <circle cx={n.x} cy="150" r="27" fill="#fff" stroke={SLATE} strokeWidth="1.5" />
              <text x={n.x} y="147" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={SLATE}>{n.t1}</text>
              <text x={n.x} y="159" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={SLATE}>{n.t2}</text>
            </g>
          ))}
          {/* Key arrows */}
          <line x1="74" y1="123" x2="74" y2="88" stroke={MUTED} strokeWidth="1.5" markerEnd={arr} />
          <line x1="94" y1="81" x2="142" y2="128" stroke={MUTED} strokeWidth="1.5" markerEnd={arr} />
          <line x1="185" y1="150" x2="213" y2="150" stroke={MUTED} strokeWidth="1.5" markerEnd={arr} />
          <line x1="234" y1="123" x2="234" y2="88" stroke={MUTED} strokeWidth="1.5" markerEnd={arr} />
          <line x1="250" y1="88" x2="250" y2="122" stroke={AMBER} strokeWidth="1.6" markerEnd={arr} />
          <text x="256" y="108" fontSize="8.2" fontWeight="700" fill={AMBER}>Loop 1</text>
          <line x1="262" y1="81" x2="309" y2="128" stroke={MUTED} strokeWidth="1.5" markerEnd={arr} />
          <line x1="351" y1="150" x2="378" y2="150" stroke={MUTED} strokeWidth="1.5" markerEnd={arr} />
          <line x1="398" y1="123" x2="398" y2="88" stroke={MUTED} strokeWidth="1.5" markerEnd={arr} />
          <line x1="414" y1="88" x2="414" y2="122" stroke={AMBER} strokeWidth="1.6" markerEnd={arr} />
          <text x="420" y="108" fontSize="8.2" fontWeight="700" fill={AMBER}>Loop 2</text>
          {/* Return paths */}
          <path d="M 433 60 L 498 60 L 498 198 L 92 198 L 74 178" fill="none" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <path d="M 278 198 L 254 175" fill="none" stroke={TEAL} strokeWidth="1.5" markerEnd={arrT} />
          <text x="160" y="210" fontSize="8.8" fill={MUTED}>Next instruction</text>
          <text x="345" y="210" fontSize="8.8" fontWeight="600" fill={TEAL}>Return loop (?)</text>
        </svg>
      );

    case 'l2-inst-cycle-state-int':
      return (
        <svg viewBox="0 0 560 205" className="h-auto w-full" role="img" aria-label="Instruction Cycle State Diagram with two added interrupt states">
          <ArrowDefs idPrefix={prefix} />
          {[
            { x: 64, t1: 'Inst.', t2: 'fetch' },
            { x: 204, t1: 'Operand', t2: 'fetch' },
            { x: 344, t1: 'Operand', t2: 'store' },
          ].map((n) => (
            <g key={n.t1 + n.t2}>
              <circle cx={n.x} cy="56" r="24" fill={SAND} stroke={SLATE} strokeWidth="1.4" />
              <text x={n.x} y="53" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={SLATE}>{n.t1}</text>
              <text x={n.x} y="65" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={SLATE}>{n.t2}</text>
            </g>
          ))}
          {[
            { x: 64, t1: 'Inst.', t2: 'addr.' },
            { x: 134, t1: 'Op.', t2: 'decode' },
            { x: 204, t1: 'Op. addr.', t2: 'calc.' },
            { x: 274, t1: 'Data', t2: 'Op.' },
            { x: 344, t1: 'Op. addr.', t2: 'calc.' },
          ].map((n, i) => (
            <g key={i}>
              <circle cx={n.x} cy="136" r="24" fill={SAND} stroke={SLATE} strokeWidth="1.4" />
              <text x={n.x} y="133" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={SLATE}>{n.t1}</text>
              <text x={n.x} y="145" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={SLATE}>{n.t2}</text>
            </g>
          ))}
          {/* Highlighted new interrupt box */}
          <rect x="382" y="96" width="160" height="80" rx="8" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.8" strokeDasharray="5 3" />
          <circle cx="424" cy="136" r="26" fill="#fff" stroke="#D97706" strokeWidth="1.6" />
          <text x="424" y="133" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={AMBER}>Interrupt</text>
          <text x="424" y="144" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={AMBER}>check</text>
          <circle cx="504" cy="136" r="26" fill="#fff" stroke={TEAL} strokeWidth="1.6" strokeDasharray="4 2" />
          <text x="504" y="141" textAnchor="middle" fontSize="14" fontWeight="700" fill={TEAL}>?</text>

          <line x1="64" y1="112" x2="64" y2="81" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="80" y1="74" x2="120" y2="115" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="158" y1="136" x2="179" y2="136" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="196" y1="112" x2="196" y2="81" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="212" y1="81" x2="212" y2="111" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="220" y1="74" x2="259" y2="115" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="298" y1="136" x2="319" y2="136" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="336" y1="112" x2="336" y2="81" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="352" y1="81" x2="352" y2="111" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="364" y1="69" x2="408" y2="114" stroke={AMBER} strokeWidth="1.5" markerEnd={arr} />
          <line x1="450" y1="136" x2="476" y2="136" stroke={AMBER} strokeWidth="1.5" markerEnd={arr} />
          <path d="M 412 160 L 386 188 L 90 188 L 70 160" fill="none" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <path d="M 244 188 L 216 159" fill="none" stroke={TEAL} strokeWidth="1.3" markerEnd={arrT} />
          <path d="M 498 162 L 478 188 L 386 188" fill="none" stroke={MUTED} strokeWidth="1.3" />
          <text x="150" y="201" textAnchor="middle" fontSize="8.6" fill={MUTED}>Next instruction</text>
          <text x="315" y="201" textAnchor="middle" fontSize="8.6" fontWeight="600" fill={TEAL}>String / vector return</text>
          <text x="456" y="201" textAnchor="middle" fontSize="8.6" fill={MUTED}>No int. / after int.</text>
        </svg>
      );

    case 'l2-inst-cycle-flow-int':
      return (
        <svg viewBox="0 -14 560 192" className="h-auto w-full" role="img" aria-label="Instruction Cycle flowchart with Fetch, Execute, and Interrupt Cycle">
          <ArrowDefs idPrefix={prefix} />
          <text x="191" y="6" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={MUTED}>Fetch Cycle</text>
          <text x="321" y="6" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={MUTED}>Execute Cycle</text>
          <text x="468" y="6" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={TEAL}>Interrupt Cycle</text>

          <rect x="20" y="76" width="76" height="34" rx="17" fill={SAND} stroke={SLATE} strokeWidth="1.5" />
          <text x="58" y="97" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>START</text>
          <line x1="96" y1="93" x2="134" y2="93" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />

          <rect x="138" y="70" width="106" height="46" rx="6" fill="#fff" stroke={SLATE} strokeWidth="1.6" />
          <text x="191" y="89" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Fetch Next</text>
          <text x="191" y="103" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Instruction</text>
          <line x1="244" y1="93" x2="268" y2="93" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />

          <rect x="272" y="70" width="98" height="46" rx="6" fill="#fff" stroke={SLATE} strokeWidth="1.6" />
          <text x="321" y="89" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Execute</text>
          <text x="321" y="103" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Instruction</text>

          <line x1="321" y1="116" x2="321" y2="137" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <rect x="283" y="139" width="76" height="28" rx="14" fill={SAND} stroke={SLATE} strokeWidth="1.4" />
          <text x="321" y="157" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>HALT</text>

          <line x1="370" y1="93" x2="411" y2="93" stroke={TEAL} strokeWidth="1.6" markerEnd={arrT} />
          <text x="391" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={TEAL}>Int.</text>
          <text x="391" y="106" textAnchor="middle" fontSize="8.2" fill={TEAL}>Enabled</text>

          <rect x="415" y="70" width="106" height="46" rx="6" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.7" />
          <text x="468" y="89" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={TEAL}>Check / Process</text>
          <text x="468" y="103" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={TEAL}>Interrupt</text>

          {/* Dashed loops marked ? so quiz questions stay genuine */}
          <path d="M 321 70 L 321 50 L 116 50 L 116 90" fill="none" stroke={AMBER} strokeWidth="1.4" strokeDasharray="4 3" markerEnd={arr} />
          <text x="232" y="45" textAnchor="middle" fontSize="8.8" fontWeight="600" fill={AMBER}>Int. Disabled → ?</text>
          <path d="M 468 70 L 468 32 L 116 32 L 116 50" fill="none" stroke={TEAL} strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="394" y="27" textAnchor="middle" fontSize="8.8" fontWeight="600" fill={TEAL}>After Interrupt → ?</text>
        </svg>
      );

    case 'l2-program-timing':
      return (
        <svg viewBox="0 0 540 210" className="h-auto w-full" role="img" aria-label="Program timing comparison for Short vs Long I/O wait with interrupts">
          {/* Short I/O Wait */}
          <text x="135" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEAL}>Short I/O Wait (with interrupts)</text>
          {[
            { y: 32, h: 20, label: '1 (User)', fill: SAND },
            { y: 55, h: 16, label: '4', fill: '#E0F2FE' },
            { y: 74, h: 28, label: '2a (Overlaps I/O)', fill: TEAL_SOFT },
            { y: 105, h: 16, label: '5', fill: AMBER_SOFT },
            { y: 124, h: 22, label: '2b (User)', fill: SAND },
            { y: 149, h: 16, label: '4', fill: '#E0F2FE' },
            { y: 168, h: 26, label: '3a (Overlaps I/O)', fill: TEAL_SOFT },
          ].map((b, i) => (
            <g key={i}>
              <rect x="40" y={b.y} width="150" height={b.h} rx="3" fill={b.fill} stroke={BORDER} strokeWidth="1.2" />
              <text x="115" y={b.y + b.h / 2 + 4} textAnchor="middle" fontSize="9.5" fontWeight="600" fill={SLATE}>{b.label}</text>
            </g>
          ))}
          <line x1="205" y1="74" x2="205" y2="102" stroke={TEAL} strokeWidth="2" />
          <text x="212" y="92" fontSize="9" fill={TEAL} fontWeight="600">I/O op</text>

          {/* Long I/O Wait */}
          <text x="395" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMBER}>Long I/O Wait (with interrupts)</text>
          {[
            { y: 32, h: 20, label: '1 (User)', fill: SAND },
            { y: 55, h: 16, label: '4', fill: '#E0F2FE' },
            { y: 74, h: 28, label: '2 (Overlaps part)', fill: TEAL_SOFT },
            { y: 105, h: 30, label: 'Processor Wait', fill: ROSE_SOFT },
            { y: 138, h: 16, label: '5', fill: AMBER_SOFT },
            { y: 157, h: 16, label: '4', fill: '#E0F2FE' },
            { y: 176, h: 22, label: '3 (User)', fill: SAND },
          ].map((b, i) => (
            <g key={i}>
              <rect x="300" y={b.y} width="150" height={b.h} rx="3" fill={b.fill} stroke={b.fill === ROSE_SOFT ? ROSE : BORDER} strokeWidth="1.2" />
              <text x="375" y={b.y + b.h / 2 + 4} textAnchor="middle" fontSize="9.5" fontWeight="600" fill={b.fill === ROSE_SOFT ? ROSE : SLATE}>{b.label}</text>
            </g>
          ))}
          <line x1="465" y1="74" x2="465" y2="135" stroke={AMBER} strokeWidth="2" />
          <text x="472" y="106" fontSize="9" fill={AMBER} fontWeight="600">Long I/O</text>
        </svg>
      );

    // ==================== LECTURE 3 ====================
    case 'l3-seq-interrupts':
      return (
        <svg viewBox="0 0 540 195" className="h-auto w-full" role="img" aria-label="Sequential multiple interrupts diagram showing Handler X disabling interrupts while Y waits">
          <ArrowDefs idPrefix={prefix} />
          <rect x="44" y="34" width="84" height="142" rx="4" fill={SAND} stroke={SLATE} strokeWidth="1.5" />
          <text x="86" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>User Program</text>
          <text x="16" y="88" fontSize="10" fontWeight="700" fill={ROSE}>X →</text>

          <rect x="224" y="34" width="84" height="90" rx="4" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.5" />
          <text x="266" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL}>Handler X</text>
          <text x="195" y="79" fontSize="10" fontWeight="700" fill={ROSE}>Y →</text>
          <line x1="308" y1="44" x2="330" y2="50" stroke={ROSE} strokeWidth="1.3" />
          <rect x="330" y="38" width="144" height="24" rx="4" fill={ROSE_SOFT} stroke={ROSE} strokeWidth="1.2" />
          <text x="402" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={ROSE}>Disable further interrupts</text>
          <line x1="308" y1="114" x2="330" y2="108" stroke={TEAL} strokeWidth="1.3" />
          <rect x="330" y="96" width="144" height="24" rx="4" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.2" />
          <text x="402" y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={TEAL}>Enable further interrupts</text>

          <rect x="400" y="132" width="102" height="44" rx="4" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.5" />
          <text x="451" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>Handler Y</text>
          <text x="451" y="165" textAnchor="middle" fontSize="9" fill={MUTED}>(runs after X)</text>

          <line x1="128" y1="84" x2="220" y2="44" stroke={SLATE} strokeWidth="1.5" markerEnd={arr} />
          <line x1="224" y1="114" x2="132" y2="90" stroke={SLATE} strokeWidth="1.5" markerEnd={arr} />
          <line x1="128" y1="92" x2="396" y2="144" stroke={AMBER} strokeWidth="1.5" markerEnd={arr} />
          <path d="M 400 168 L 132 102" fill="none" stroke={AMBER} strokeWidth="1.4" strokeDasharray="4 2" markerEnd={arr} />
        </svg>
      );

    case 'l3-nested-interrupts':
      return (
        <svg viewBox="0 -8 540 174" className="h-auto w-full" role="img" aria-label="Nested interrupt arrivals timeline for Printer, Communication, and Disk">
          <ArrowDefs idPrefix={prefix} />
          {/* Time axis */}
          <line x1="90" y1="132" x2="505" y2="132" stroke={SLATE} strokeWidth="1.6" markerEnd={arr} />
          {[0, 10, 15, 20, 25, 30, 35, 40].map((t) => {
            const x = 100 + t * 9.5;
            return (
              <g key={t}>
                <line x1={x} y1="127" x2={x} y2="137" stroke={SLATE} strokeWidth="1.2" />
                <text x={x} y="152" textAnchor="middle" fontSize="10" fontFamily="monospace" fill={MUTED}>{t}</text>
              </g>
            );
          })}
          <text x="500" y="152" fontSize="9.5" fill={LIGHT}>t</text>

          {/* Priority tracks */}
          {[
            { label: 'Comm (P=5)', y: 34, t: 15, color: TEAL },
            { label: 'Disk (P=4)', y: 66, t: 20, color: AMBER },
            { label: 'Printer (P=2)', y: 98, t: 10, color: ROSE },
          ].map((tr) => {
            const x = 100 + tr.t * 9.5;
            return (
              <g key={tr.label}>
                <text x="86" y={tr.y + 4} textAnchor="end" fontSize="10" fontWeight="700" fill={SLATE}>{tr.label}</text>
                <line x1="96" y1={tr.y} x2="490" y2={tr.y} stroke={SAND_ALT} strokeWidth="2" />
                <circle cx={x} cy={tr.y} r="5.5" fill={tr.color} />
                <line x1={x} y1={tr.y + 6} x2={x} y2="127" stroke={tr.color} strokeWidth="1.2" strokeDasharray="3 2" />
                <text x={x} y={tr.y - 9} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={tr.color}>arrives @{tr.t}</text>
              </g>
            );
          })}
          <text x="295" y="7" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={MUTED}>Each ISR needs 10 time units • Higher number = higher priority</text>
        </svg>
      );

    case 'l3-module-cpu':
      return (
        <svg viewBox="0 0 460 155" className="h-auto w-full" role="img" aria-label="CPU interconnection signals block diagram">
          <ArrowDefs idPrefix={prefix} />
          <rect x="170" y="20" width="120" height="114" rx="8" fill={SAND} stroke={SLATE} strokeWidth="1.8" />
          <text x="230" y="82" textAnchor="middle" fontSize="15" fontWeight="700" fill={SLATE}>CPU</text>
          {['Instructions', 'Data', 'Interrupts'].map((lbl, i) => (
            <g key={lbl}>
              <line x1="58" y1={42 + i * 36} x2="166" y2={42 + i * 36} stroke={TEAL} strokeWidth="2" markerEnd={arrT} />
              <text x="112" y={36 + i * 36} textAnchor="middle" fontSize="10.5" fontWeight="600" fill={TEAL}>{lbl}</text>
            </g>
          ))}
          {['Address', 'Control Signals', 'Data'].map((lbl, i) => (
            <g key={lbl}>
              <line x1="290" y1={42 + i * 36} x2="398" y2={42 + i * 36} stroke={AMBER} strokeWidth="2" markerEnd={arr} />
              <text x="344" y={36 + i * 36} textAnchor="middle" fontSize="10.5" fontWeight="600" fill={SLATE}>{lbl}</text>
            </g>
          ))}
        </svg>
      );

    case 'l3-module-memory':
      return (
        <svg viewBox="0 0 460 155" className="h-auto w-full" role="img" aria-label="Memory module interconnection signals diagram">
          <ArrowDefs idPrefix={prefix} />
          <rect x="170" y="18" width="120" height="118" rx="8" fill={SAND} stroke={SLATE} strokeWidth="1.8" />
          <text x="230" y="64" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={SLATE}>Memory</text>
          <text x="230" y="84" textAnchor="middle" fontSize="10" fill={MUTED}>N Words</text>
          <text x="230" y="102" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill={LIGHT}>0 … N−1</text>
          {['Read', 'Write', 'Address', 'Data (in)'].map((lbl, i) => (
            <g key={lbl}>
              <line x1="60" y1={34 + i * 28} x2="166" y2={34 + i * 28} stroke={TEAL} strokeWidth="1.8" markerEnd={arrT} />
              <text x="112" y={29 + i * 28} textAnchor="middle" fontSize="10" fontWeight="600" fill={TEAL}>{lbl}</text>
            </g>
          ))}
          <line x1="290" y1="77" x2="396" y2="77" stroke={AMBER} strokeWidth="2" markerEnd={arr} />
          <text x="344" y="69" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={SLATE}>Data (out)</text>
        </svg>
      );

    case 'l3-module-io':
      return (
        <svg viewBox="0 0 460 165" className="h-auto w-full" role="img" aria-label="I/O module interconnection signals diagram">
          <ArrowDefs idPrefix={prefix} />
          <rect x="170" y="18" width="120" height="128" rx="8" fill={SAND} stroke={SLATE} strokeWidth="1.8" />
          <text x="230" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>I/O Module</text>
          <text x="230" y="92" textAnchor="middle" fontSize="10" fill={MUTED}>M Ports</text>
          {[
            { y: 34, l: 'Read / Write', dir: 'in' },
            { y: 60, l: 'Address', dir: 'in' },
            { y: 86, l: 'Internal Data', dir: 'both' },
            { y: 118, l: 'Interrupts', dir: 'out' },
          ].map((s) => (
            <g key={s.l}>
              <line
                x1="58"
                y1={s.y}
                x2="166"
                y2={s.y}
                stroke={s.dir === 'out' ? ROSE : TEAL}
                strokeWidth="1.8"
                markerStart={s.dir === 'out' || s.dir === 'both' ? arr : undefined}
                markerEnd={s.dir === 'in' || s.dir === 'both' ? arrT : undefined}
              />
              <text x="112" y={s.y - 6} textAnchor="middle" fontSize="9.8" fontWeight="600" fill={s.dir === 'out' ? ROSE : TEAL}>{s.l}</text>
            </g>
          ))}
          <line x1="290" y1="54" x2="396" y2="54" stroke={SLATE} strokeWidth="1.8" markerEnd={arr} />
          <text x="344" y="47" textAnchor="middle" fontSize="10" fontWeight="600" fill={SLATE}>Control Signals</text>
          <line x1="290" y1="98" x2="396" y2="98" stroke={MUTED} strokeWidth="1.8" markerStart={arr} markerEnd={arr} />
          <text x="344" y="91" textAnchor="middle" fontSize="10" fontWeight="600" fill={MUTED}>External Data</text>
        </svg>
      );

    case 'l3-bus-scheme':
      return (
        <svg viewBox="0 0 540 165" className="h-auto w-full" role="img" aria-label="Shared system bus with Control, Address, and Data lines">
          {[
            { x: 24, label: 'CPU' },
            { x: 126, label: 'Memory' },
            { x: 236, label: 'Memory' },
            { x: 342, label: 'I/O' },
            { x: 444, label: 'I/O' },
          ].map((m) => (
            <g key={m.x}>
              <rect x={m.x} y="18" width="76" height="44" rx="5" fill={SAND} stroke={SLATE} strokeWidth="1.6" />
              <text x={m.x + 38} y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>{m.label}</text>
              <line x1={m.x + 16} y1="62" x2={m.x + 16} y2="140" stroke={MUTED} strokeWidth="1.6" />
              <line x1={m.x + 38} y1="62" x2={m.x + 38} y2="114" stroke={AMBER} strokeWidth="1.6" />
              <line x1={m.x + 60} y1="62" x2={m.x + 60} y2="88" stroke={TEAL} strokeWidth="1.6" />
            </g>
          ))}
          <text x="219" y="44" textAnchor="middle" fontSize="14" fill={LIGHT}>…</text>
          <text x="431" y="44" textAnchor="middle" fontSize="14" fill={LIGHT}>…</text>

          <rect x="64" y="80" width="444" height="16" rx="3" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.5" />
          <text x="286" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill={TEAL}>Control Lines</text>

          <rect x="48" y="106" width="444" height="16" rx="3" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.5" />
          <text x="270" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill={AMBER}>Address Lines</text>

          <rect x="30" y="132" width="444" height="16" rx="3" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <text x="252" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Data Lines</text>
        </svg>
      );

    case 'l3-inst-16bit-format':
      return (
        <svg viewBox="0 0 540 105" className="h-auto w-full" role="img" aria-label="16-bit instruction representation divided into Opcode and Operand Reference fields">
          <text x="108" y="24" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={AMBER}>4 bits</text>
          <text x="243" y="24" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={TEAL}>6 bits</text>
          <text x="405" y="24" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={TEAL}>6 bits</text>
          <rect x="54" y="32" width="108" height="36" fill={AMBER_SOFT} stroke={SLATE} strokeWidth="1.6" />
          <text x="108" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>Opcode</text>
          <rect x="162" y="32" width="162" height="36" fill={TEAL_SOFT} stroke={SLATE} strokeWidth="1.6" />
          <text x="243" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL}>Operand Reference</text>
          <rect x="324" y="32" width="162" height="36" fill={TEAL_SOFT} stroke={SLATE} strokeWidth="1.6" />
          <text x="405" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL}>Operand Reference</text>
          <line x1="54" y1="84" x2="486" y2="84" stroke={MUTED} strokeWidth="1.4" />
          <text x="270" y="99" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>16 bits total (loaded into IR during execution)</text>
        </svg>
      );

    case 'l3-shift-rotate':
      return (
        <svg viewBox="0 0 560 218" className="h-auto w-full" role="img" aria-label="Comparison of four bit-movement patterns: zero-fill right, sign-preserve right, wraparound right, and sign-preserve left">
          <ArrowDefs idPrefix={prefix} />
          {[
            { y: 26, label: 'Pattern A', dir: 'right', fill: '0', wrap: false, keepS: false, note: '0 fills left; LSB dropped' },
            { y: 74, label: 'Pattern B', dir: 'right', fill: 'S', wrap: false, keepS: true, note: 'MSB sign bit S preserved' },
            { y: 124, label: 'Pattern C', dir: 'right', fill: '', wrap: true, keepS: false, note: 'LSB wraps around to MSB' },
            { y: 174, label: 'Pattern D', dir: 'left', fill: '0', wrap: false, keepS: true, note: '0 fills right; sign S kept left' },
          ].map((row) => (
            <g key={row.label}>
              <text x="14" y={row.y + 16} fontSize="10.5" fontWeight="700" fill={SLATE}>{row.label}</text>
              {Array.from({ length: 8 }).map((_, i) => (
                <g key={i}>
                  <rect
                    x={124 + i * 32}
                    y={row.y}
                    width="32"
                    height="24"
                    fill={i === 0 && row.keepS ? TEAL_SOFT : SAND}
                    stroke={SLATE}
                    strokeWidth="1.2"
                  />
                  {i === 0 && row.keepS && (
                    <text x={140} y={row.y + 16} textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL}>S</text>
                  )}
                  {row.dir === 'right' && i < 7 && (
                    <path
                      d={`M ${140 + i * 32} ${row.y - 2} Q ${156 + i * 32} ${row.y - 12} ${172 + i * 32} ${row.y - 2}`}
                      fill="none"
                      stroke={TEAL}
                      strokeWidth="1.2"
                      markerEnd={arrT}
                    />
                  )}
                  {row.dir === 'left' && i > 0 && (
                    <path
                      d={`M ${140 + i * 32} ${row.y - 2} Q ${124 + i * 32} ${row.y - 12} ${108 + i * 32} ${row.y - 2}`}
                      fill="none"
                      stroke={TEAL}
                      strokeWidth="1.2"
                      markerEnd={arrT}
                    />
                  )}
                </g>
              ))}
              {row.dir === 'right' && row.fill === '0' && (
                <>
                  <text x="98" y={row.y + 4} fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={AMBER}>0</text>
                  <path d={`M 106 ${row.y - 2} Q 124 ${row.y - 13} 138 ${row.y - 2}`} fill="none" stroke={AMBER} strokeWidth="1.4" markerEnd={arr} />
                </>
              )}
              {row.dir === 'left' && row.fill === '0' && (
                <>
                  <text x="392" y={row.y + 4} fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={AMBER}>0</text>
                  <path d={`M 388 ${row.y - 2} Q 374 ${row.y - 13} 364 ${row.y - 2}`} fill="none" stroke={AMBER} strokeWidth="1.4" markerEnd={arr} />
                  <path d={`M 134 ${row.y - 2} Q 120 ${row.y - 13} 106 ${row.y - 2}`} fill="none" stroke={ROSE} strokeWidth="1.3" markerEnd={arrR} />
                </>
              )}
              {row.wrap && (
                <path d={`M 364 ${row.y - 2} Q 252 ${row.y - 24} 140 ${row.y - 2}`} fill="none" stroke={ROSE} strokeWidth="1.4" markerEnd={arrR} />
              )}
              <text x="412" y={row.y + 16} fontSize="9.6" fill={MUTED}>{row.note}</text>
            </g>
          ))}
        </svg>
      );

    case 'l3-stack-lifo':
      return (
        <svg viewBox="0 0 460 155" className="h-auto w-full" role="img" aria-label="Last-In-First-Out Stack showing implicit Top of Stack pointer">
          <ArrowDefs idPrefix={prefix} />
          <rect x="210" y="18" width="110" height="24" fill="#fff" stroke={BORDER} strokeWidth="1.2" />
          <rect x="210" y="42" width="110" height="24" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.4" />
          <text x="265" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>b (top)</text>
          <rect x="210" y="66" width="110" height="24" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.4" />
          <text x="265" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL}>a</text>
          <rect x="210" y="90" width="110" height="24" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
          <text x="265" y="106" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={SLATE}>5</text>
          <rect x="210" y="114" width="110" height="24" fill="#fff" stroke={BORDER} strokeWidth="1.2" />
          <text x="265" y="130" textAnchor="middle" fontSize="11" fill={LIGHT}>⋮</text>

          <line x1="140" y1="54" x2="205" y2="54" stroke={TEAL} strokeWidth="2" markerEnd={arrT} />
          <text x="134" y="58" textAnchor="end" fontSize="10.5" fontWeight="700" fill={TEAL}>Top of stack</text>
          <text x="342" y="70" fontSize="10.5" fontWeight="700" fill={SLATE}>LIFO Stack</text>
          <text x="342" y="86" fontSize="9.5" fill={MUTED}>push a → push b</text>
          <text x="342" y="100" fontSize="9.5" fill={MUTED}>add → pop c</text>
        </svg>
      );

    // ==================== LECTURE 4–5 ====================
    case 'l45-lang-hierarchy':
      return (
        <svg viewBox="0 0 460 226" className="h-auto w-full" role="img" aria-label="Hierarchy of languages stack with four numbered boundary positions between layers">
          {[
            { y: 12, label: 'Application Programs' },
            { y: 56, label: 'High-Level Languages' },
            { y: 100, label: 'Assembly Language' },
            { y: 144, label: 'Machine Language' },
            { y: 188, label: 'Hardware' },
          ].map((l, idx) => (
            <g key={l.label}>
              <rect x="95" y={l.y} width="270" height="28" rx="5" fill={SAND} stroke={SLATE} strokeWidth="1.5" />
              <text x="230" y={l.y + 18} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>{l.label}</text>
              {idx < 4 && (
                <g>
                  <line x1="60" y1={l.y + 36} x2="400" y2={l.y + 36} stroke={BORDER} strokeWidth="1.2" strokeDasharray="4 4" />
                  <circle cx="48" cy={l.y + 36} r="9" fill="#FFFFFF" stroke={TEAL} strokeWidth="1.3" />
                  <text x="48" y={l.y + 39.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={TEAL}>{idx + 1}</text>
                </g>
              )}
            </g>
          ))}
        </svg>
      );

    case 'l45-compiler-paths':
      return (
        <svg viewBox="0 0 540 135" className="h-auto w-full" role="img" aria-label="Dual compiler translation paths: direct and via assembler">
          <ArrowDefs idPrefix={prefix} />
          {/* Direct path */}
          <rect x="20" y="18" width="90" height="34" rx="5" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.5" />
          <text x="65" y="39" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={TEAL}>HLL</text>
          <line x1="110" y1="35" x2="178" y2="35" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <rect x="182" y="18" width="110" height="34" rx="5" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.5" />
          <text x="237" y="39" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>Compiler</text>
          <line x1="292" y1="35" x2="404" y2="35" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <rect x="408" y="18" width="112" height="34" rx="5" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <text x="464" y="39" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Machine Code</text>

          {/* Indirect path */}
          <rect x="20" y="80" width="90" height="34" rx="5" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.5" />
          <text x="65" y="101" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={TEAL}>HLL</text>
          <line x1="110" y1="97" x2="136" y2="97" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <rect x="140" y="80" width="76" height="34" rx="5" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.5" />
          <text x="178" y="101" textAnchor="middle" fontSize="10" fontWeight="700" fill={AMBER}>Compiler</text>
          <line x1="216" y1="97" x2="236" y2="97" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <rect x="240" y="80" width="66" height="34" rx="5" fill={SAND} stroke={SLATE} strokeWidth="1.3" />
          <text x="273" y="101" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={SLATE}>Assembly</text>
          <line x1="306" y1="97" x2="324" y2="97" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <rect x="328" y="80" width="70" height="34" rx="5" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.3" />
          <text x="363" y="101" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={TEAL}>Assembler</text>
          <line x1="398" y1="97" x2="414" y2="97" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <rect x="418" y="80" width="102" height="34" rx="5" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <text x="469" y="101" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Machine Code</text>
        </svg>
      );

    case 'l45-build-pipeline':
      return (
        <svg viewBox="0 0 540 135" className="h-auto w-full" role="img" aria-label="Assemble-and-link build pipeline from source files to executable">
          <ArrowDefs idPrefix={prefix} />
          <rect x="18" y="20" width="88" height="30" rx="4" fill={SAND} stroke={SLATE} strokeWidth="1.3" />
          <text x="62" y="39" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={SLATE}>Source File 1</text>
          <rect x="18" y="58" width="88" height="30" rx="4" fill={SAND} stroke={SLATE} strokeWidth="1.3" />
          <text x="62" y="77" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={SLATE}>Source File 2</text>

          <line x1="106" y1="35" x2="132" y2="35" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="106" y1="73" x2="132" y2="73" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />

          <rect x="136" y="18" width="76" height="72" rx="6" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="174" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={TEAL}>Assembler</text>

          <line x1="212" y1="35" x2="238" y2="35" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="212" y1="73" x2="238" y2="73" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />

          <rect x="242" y="20" width="76" height="30" rx="4" fill="#fff" stroke={BORDER} strokeWidth="1.3" />
          <text x="280" y="39" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={MUTED}>File 1 (?)</text>
          <rect x="242" y="58" width="76" height="30" rx="4" fill="#fff" stroke={BORDER} strokeWidth="1.3" />
          <text x="280" y="77" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={MUTED}>File 2 (?)</text>

          <rect x="242" y="96" width="76" height="26" rx="4" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.2" />
          <text x="280" y="113" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={AMBER}>Libraries</text>

          <line x1="318" y1="35" x2="346" y2="55" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="318" y1="73" x2="346" y2="68" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="318" y1="109" x2="346" y2="82" stroke={AMBER} strokeWidth="1.4" markerEnd={arr} />

          <rect x="350" y="42" width="72" height="52" rx="6" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" strokeDasharray="4 2" />
          <text x="386" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEAL}>?</text>

          <line x1="422" y1="68" x2="446" y2="68" stroke={MUTED} strokeWidth="1.5" markerEnd={arr} />
          <rect x="450" y="48" width="76" height="40" rx="6" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.6" />
          <text x="488" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Executable</text>
        </svg>
      );

    case 'l45-alignment-endian':
      return (
        <svg viewBox="0 0 540 140" className="h-auto w-full" role="img" aria-label="32-bit byte-addressed memory showing 4-byte aligned word addresses">
          <text x="270" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>Byte-Addressed 32-Bit Memory (4 bytes per word)</text>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((b) => (
            <g key={b}>
              <text x={72 + b * 54} y="42" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight={b % 4 === 0 ? '700' : '400'} fill={b % 4 === 0 ? TEAL : MUTED}>addr {b}</text>
              <rect x={45 + b * 54} y="48" width="54" height="32" fill={b < 4 ? TEAL_SOFT : SAND} stroke={SLATE} strokeWidth="1.2" />
              <text x={72 + b * 54} y="68" textAnchor="middle" fontSize="10" fontFamily="monospace" fill={LIGHT}>byte</text>
            </g>
          ))}
          <rect x="45" y="92" width="216" height="22" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
          <text x="153" y="107" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065F46">Aligned Word 0 (bytes 0–3)</text>
          <rect x="261" y="92" width="216" height="22" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
          <text x="369" y="107" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065F46">Aligned Word 1 (bytes 4–7)</text>
          <text x="270" y="132" textAnchor="middle" fontSize="9.5" fill={MUTED}>Word size = 4 bytes (32 bits) · Byte-addressed memory</text>
        </svg>
      );

    // ==================== LECTURE 6 ====================
    case 'l6-addr-immediate':
      return (
        <svg viewBox="0 0 420 92" className="h-auto w-full" role="img" aria-label="Immediate addressing schematic">
          <text x="210" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>Instruction</text>
          <rect x="75" y="30" width="60" height="32" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.6" />
          <text x="105" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={MUTED}>Op</text>
          <rect x="135" y="30" width="210" height="32" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.8" />
          <text x="240" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill={TEAL}>A (Operand Value)</text>
          <text x="210" y="80" textAnchor="middle" fontSize="9.8" fill={MUTED}>Value sits directly inside the instruction</text>
        </svg>
      );

    case 'l6-addr-direct':
      return (
        <svg viewBox="0 0 460 128" className="h-auto w-full" role="img" aria-label="Direct addressing schematic">
          <ArrowDefs idPrefix={prefix} />
          <text x="148" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Instruction</text>
          <rect x="44" y="26" width="52" height="28" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <rect x="96" y="26" width="156" height="28" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="174" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill={TEAL}>A</text>
          <path d="M 174 54 L 174 88 L 306 88" fill="none" stroke={TEAL} strokeWidth="1.8" markerEnd={arrT} />
          <text x="366" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Memory</text>
          <rect x="310" y="26" width="112" height="86" fill={SAND} stroke={SLATE} strokeWidth="1.6" />
          <rect x="310" y="75" width="112" height="24" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.4" />
          <text x="366" y="91" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>Operand</text>
        </svg>
      );

    case 'l6-addr-indirect':
      return (
        <svg viewBox="0 0 460 138" className="h-auto w-full" role="img" aria-label="Indirect addressing schematic">
          <ArrowDefs idPrefix={prefix} />
          <rect x="34" y="26" width="48" height="26" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <rect x="82" y="26" width="140" height="26" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="152" y="43" textAnchor="middle" fontSize="12" fontWeight="700" fill={TEAL}>A</text>
          <path d="M 152 52 L 152 104 L 272 104" fill="none" stroke={TEAL} strokeWidth="1.8" markerEnd={arrT} />
          <text x="330" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Memory</text>
          <rect x="276" y="26" width="108" height="96" fill={SAND} stroke={SLATE} strokeWidth="1.6" />
          <rect x="276" y="92" width="108" height="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.3" />
          <text x="330" y="107" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={SLATE}>Pointer</text>
          <path d="M 384 103 L 418 103 L 418 52 L 387 52" fill="none" stroke={AMBER} strokeWidth="1.8" markerEnd={arr} />
          <rect x="276" y="40" width="108" height="24" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.4" />
          <text x="330" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>Operand</text>
        </svg>
      );

    case 'l6-addr-multilevel':
      return (
        <svg viewBox="0 0 540 128" className="h-auto w-full" role="img" aria-label="Multilevel indirect addressing memory pointer chain from 100 to 400">
          <ArrowDefs idPrefix={prefix} />
          <text x="270" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>Pointer Chain: SUB (((100)))</text>
          {[
            { x: 20, label: 'Inst', val: '100', bg: TEAL_SOFT, stroke: TEAL },
            { x: 124, label: 'Mem[100]', val: '200', bg: SAND, stroke: SLATE },
            { x: 228, label: 'Mem[200]', val: '300', bg: SAND, stroke: SLATE },
            { x: 332, label: 'Mem[300]', val: '400', bg: SAND, stroke: SLATE },
            { x: 436, label: 'Mem[400]', val: '55', bg: AMBER_SOFT, stroke: '#D97706' },
          ].map((b, i) => (
            <g key={b.label}>
              <text x={b.x + 38} y="44" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={MUTED}>{b.label}</text>
              <rect x={b.x} y="50" width="76" height="36" rx="6" fill={b.bg} stroke={b.stroke} strokeWidth="1.6" />
              <text x={b.x + 38} y="73" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="700" fill={SLATE}>{b.val}</text>
              {i < 4 && (
                <line x1={b.x + 76} y1="68" x2={b.x + 100} y2="68" stroke={TEAL} strokeWidth="1.8" markerEnd={arrT} />
              )}
            </g>
          ))}
          <text x="270" y="112" textAnchor="middle" fontSize="9.8" fill={MUTED}>Follow each memory address dereference one step at a time</text>
        </svg>
      );

    case 'l6-addr-register':
      return (
        <svg viewBox="0 0 460 124" className="h-auto w-full" role="img" aria-label="Register addressing schematic">
          <ArrowDefs idPrefix={prefix} />
          <rect x="44" y="24" width="140" height="28" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <rect x="184" y="24" width="56" height="28" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="212" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill={TEAL}>R</text>
          <path d="M 212 52 L 212 78 L 296 78" fill="none" stroke={TEAL} strokeWidth="1.8" markerEnd={arrT} />
          <text x="356" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Registers</text>
          <rect x="300" y="28" width="112" height="78" fill={SAND} stroke={SLATE} strokeWidth="1.6" />
          <rect x="300" y="66" width="112" height="24" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.4" />
          <text x="356" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>Operand</text>
        </svg>
      );

    case 'l6-addr-reg-indirect':
      return (
        <svg viewBox="0 0 500 132" className="h-auto w-full" role="img" aria-label="Register Indirect addressing schematic">
          <ArrowDefs idPrefix={prefix} />
          <rect x="28" y="22" width="128" height="26" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <rect x="156" y="22" width="48" height="26" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="180" y="39" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEAL}>R</text>
          <path d="M 180 48 L 180 76 L 236 76" fill="none" stroke={TEAL} strokeWidth="1.8" markerEnd={arrT} />
          <text x="278" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Registers</text>
          <rect x="240" y="28" width="76" height="82" fill={SAND} stroke={SLATE} strokeWidth="1.5" />
          <rect x="240" y="64" width="76" height="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.3" />
          <text x="278" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={SLATE}>Ptr</text>
          <line x1="316" y1="75" x2="366" y2="75" stroke={AMBER} strokeWidth="1.8" markerEnd={arr} />
          <text x="420" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Memory</text>
          <rect x="370" y="28" width="100" height="82" fill={SAND} stroke={SLATE} strokeWidth="1.5" />
          <rect x="370" y="63" width="100" height="24" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.4" />
          <text x="420" y="79" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>Operand</text>
        </svg>
      );

    case 'l6-addr-displacement':
      return (
        <svg viewBox="0 0 520 140" className="h-auto w-full" role="img" aria-label="Displacement addressing schematic adding A and register R">
          <ArrowDefs idPrefix={prefix} />
          <text x="150" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Instruction</text>
          <rect x="30" y="24" width="44" height="26" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <rect x="74" y="24" width="52" height="26" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="100" y="41" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEAL}>R</text>
          <rect x="126" y="24" width="132" height="26" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.6" />
          <text x="192" y="41" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMBER}>A</text>

          <path d="M 100 50 L 100 94 L 136 94" fill="none" stroke={TEAL} strokeWidth="1.6" markerEnd={arrT} />
          <rect x="140" y="68" width="84" height="58" fill={SAND} stroke={SLATE} strokeWidth="1.5" />
          <text x="182" y="99" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={SLATE}>[R]</text>
          <line x1="224" y1="94" x2="262" y2="94" stroke={TEAL} strokeWidth="1.6" markerEnd={arrT} />

          <path d="M 220 50 L 220 62 L 280 62 L 280 78" fill="none" stroke={AMBER} strokeWidth="1.6" markerEnd={arr} />
          <circle cx="280" cy="94" r="14" fill="#fff" stroke={SLATE} strokeWidth="1.8" />
          <text x="280" y="99" textAnchor="middle" fontSize="15" fontWeight="700" fill={SLATE}>+</text>

          <line x1="294" y1="94" x2="356" y2="94" stroke={SLATE} strokeWidth="1.8" markerEnd={arr} />
          <text x="325" y="87" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={TEAL}>EA</text>
          <text x="424" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Memory</text>
          <rect x="360" y="26" width="128" height="100" fill={SAND} stroke={SLATE} strokeWidth="1.6" />
          <rect x="360" y="82" width="128" height="24" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.4" />
          <text x="424" y="98" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>Operand</text>
        </svg>
      );

    case 'l6-addr-pre-post':
      return (
        <svg viewBox="0 0 540 128" className="h-auto w-full" role="img" aria-label="Comparison of Preindexing (index then dereference) vs Postindexing (dereference then index)">
          <ArrowDefs idPrefix={prefix} />
          {/* Top: index then deref */}
          <text x="16" y="42" fontSize="10.5" fontWeight="700" fill={TEAL}>Order 1</text>
          <rect x="86" y="22" width="126" height="32" rx="5" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.4" />
          <text x="149" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={TEAL}>1. Index: A + [R]</text>
          <line x1="212" y1="38" x2="246" y2="38" stroke={TEAL} strokeWidth="1.6" markerEnd={arrT} />
          <rect x="250" y="22" width="136" height="32" rx="5" fill="#fff" stroke={SLATE} strokeWidth="1.4" />
          <text x="318" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>2. Deref: [ … ]</text>
          <line x1="386" y1="38" x2="418" y2="38" stroke={TEAL} strokeWidth="1.6" markerEnd={arrT} />
          <text x="426" y="42" fontSize="11" fontFamily="monospace" fontWeight="700" fill={TEAL}>[A + [R]]</text>

          {/* Bottom: deref then index */}
          <text x="16" y="96" fontSize="10.5" fontWeight="700" fill={AMBER}>Order 2</text>
          <rect x="86" y="76" width="126" height="32" rx="5" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.4" />
          <text x="149" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>1. Deref: [A]</text>
          <line x1="212" y1="92" x2="246" y2="92" stroke={AMBER} strokeWidth="1.6" markerEnd={arr} />
          <rect x="250" y="76" width="136" height="32" rx="5" fill="#fff" stroke={SLATE} strokeWidth="1.4" />
          <text x="318" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>2. Index: + [R]</text>
          <line x1="386" y1="92" x2="418" y2="92" stroke={AMBER} strokeWidth="1.6" markerEnd={arr} />
          <text x="426" y="96" fontSize="11" fontFamily="monospace" fontWeight="700" fill={AMBER}>[A] + [R]</text>
        </svg>
      );

    case 'l6-addr-stack':
      return (
        <svg viewBox="0 0 420 112" className="h-auto w-full" role="img" aria-label="Stack addressing with implicit Top of Stack register SP">
          <ArrowDefs idPrefix={prefix} />
          <text x="210" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Instruction (no address field)</text>
          <rect x="110" y="24" width="200" height="24" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <text x="210" y="40" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={MUTED}>Opcode only</text>
          <path d="M 140 60 L 140 84 L 194 84" fill="none" stroke={TEAL} strokeWidth="1.8" markerEnd={arrT} />
          <text x="114" y="76" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={TEAL}>Implicit</text>
          <rect x="198" y="70" width="118" height="28" rx="4" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="257" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={TEAL}>Top of Stack (SP)</text>
        </svg>
      );

    // ==================== LECTURE 7 ====================
    case 'l7-memory-hierarchy':
      return (
        <svg viewBox="0 0 540 198" className="h-auto w-full" role="img" aria-label="Memory hierarchy pyramid from Registers down to Magnetic Tape">
          <ArrowDefs idPrefix={prefix} />
          {/* Pyramid tiers */}
          <polygon points="180,16 112,78 248,78" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="180" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={TEAL}>Regs / Cache</text>
          <text x="180" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={TEAL}>Main Memory</text>

          <polygon points="112,78 72,130 288,130 248,78" fill={SAND} stroke={SLATE} strokeWidth="1.6" />
          <text x="180" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Disk, CD/DVD</text>
          <text x="180" y="116" textAnchor="middle" fontSize="9.5" fill={MUTED}>Blu-Ray</text>

          <polygon points="72,130 34,180 326,180 288,130" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.6" />
          <text x="180" y="159" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Magnetic Tape</text>

          {/* Downward arrow + masked trend slots */}
          <line x1="364" y1="24" x2="364" y2="174" stroke={TEAL} strokeWidth="4" markerEnd={arrT} />
          <rect x="386" y="42" width="136" height="114" rx="8" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.4" />
          <text x="454" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill={AMBER}>Moving Down:</text>
          <text x="454" y="84" textAnchor="middle" fontSize="10" fill={SLATE}>• Cost per bit: ?</text>
          <text x="454" y="103" textAnchor="middle" fontSize="10" fill={SLATE}>• Capacity: ?</text>
          <text x="454" y="122" textAnchor="middle" fontSize="10" fill={SLATE}>• Access time: ?</text>
          <text x="454" y="141" textAnchor="middle" fontSize="10" fill={SLATE}>• Access freq.: ?</text>
        </svg>
      );

    case 'l7-memory-hierarchy-tiers':
      return (
        <svg viewBox="0 0 540 194" className="h-auto w-full" role="img" aria-label="Memory hierarchy pyramid highlighting three storage tier labels">
          <polygon points="190,16 124,74 256,74" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="190" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={TEAL}>Regs / Cache / MM</text>

          <polygon points="124,74 78,128 302,128 256,74" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.8" />
          <text x="190" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill={AMBER}>Disk, CD-RW, DVD-RAM</text>

          <polygon points="78,128 36,178 344,178 302,128" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.6" />
          <text x="190" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Magnetic Tape</text>

          <text x="372" y="54" fontSize="10.5" fontWeight="700" fill={TEAL}>Tier 1: Inboard memory</text>
          <text x="372" y="106" fontSize="10.5" fontWeight="700" fill={AMBER}>Tier 2: ?</text>
          <text x="372" y="158" fontSize="10.5" fontWeight="700" fill={SLATE}>Tier 3: Off-line storage</text>
        </svg>
      );

    case 'l7-locality-clusters':
      return (
        <svg viewBox="0 -6 460 162" className="h-auto w-full" role="img" aria-label="Locality of reference diagram showing CPU accessing clustered regions in main memory">
          <ArrowDefs idPrefix={prefix} />
          <rect x="44" y="42" width="104" height="72" rx="6" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.8" />
          <text x="96" y="83" textAnchor="middle" fontSize="14" fontWeight="700" fill={SLATE}>CPU</text>

          <rect x="292" y="14" width="120" height="128" fill={SAND} stroke={SLATE} strokeWidth="1.6" />
          <text x="352" y="10" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Main Memory</text>
          <ellipse cx="352" cy="38" rx="44" ry="15" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" />
          <ellipse cx="352" cy="78" rx="46" ry="16" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
          <ellipse cx="352" cy="118" rx="44" ry="15" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />

          <line x1="154" y1="62" x2="300" y2="38" stroke="#0284C7" strokeWidth="2.2" markerStart={arr} markerEnd={arr} />
          <line x1="154" y1="78" x2="298" y2="78" stroke="#059669" strokeWidth="2.4" markerStart={arrT} markerEnd={arrT} />
          <line x1="154" y1="94" x2="300" y2="118" stroke="#D97706" strokeWidth="2.2" markerStart={arr} markerEnd={arr} />
        </svg>
      );

    case 'l7-cache-concept':
      return (
        <svg viewBox="0 0 540 120" className="h-auto w-full" role="img" aria-label="One-level cache memory block diagram">
          <ArrowDefs idPrefix={prefix} />
          <rect x="28" y="42" width="96" height="54" rx="6" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.8" />
          <text x="76" y="74" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEAL}>CPU</text>

          <line x1="126" y1="62" x2="196" y2="62" stroke={MUTED} strokeWidth="1.8" markerEnd={arr} />
          <line x1="196" y1="78" x2="126" y2="78" stroke={MUTED} strokeWidth="1.8" markerEnd={arr} />
          <text x="161" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>Transfer A (?)</text>

          <rect x="200" y="42" width="110" height="54" rx="6" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.8" />
          <text x="255" y="74" textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>Cache</text>

          <line x1="312" y1="62" x2="384" y2="62" stroke={MUTED} strokeWidth="1.8" markerEnd={arr} />
          <line x1="384" y1="78" x2="312" y2="78" stroke={MUTED} strokeWidth="1.8" markerEnd={arr} />
          <text x="348" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={TEAL}>Transfer B (?)</text>

          <rect x="388" y="28" width="128" height="80" rx="6" fill={SAND} stroke={SLATE} strokeWidth="1.8" />
          <text x="452" y="72" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SLATE}>Main Memory</text>
        </svg>
      );

    case 'l7-cache-multilevel':
      return (
        <svg viewBox="0 0 540 120" className="h-auto w-full" role="img" aria-label="Three-level cached memory system from CPU through L1, L2, L3 to Main Memory">
          <ArrowDefs idPrefix={prefix} />
          {[
            { x: 16, y: 42, w: 66, h: 48, label: 'CPU', bg: TEAL_SOFT, stroke: TEAL },
            { x: 112, y: 38, w: 70, h: 56, label: 'L1', bg: '#fff', stroke: SLATE },
            { x: 212, y: 30, w: 74, h: 72, label: 'L2', bg: SAND, stroke: SLATE },
            { x: 316, y: 22, w: 80, h: 88, label: 'L3', bg: SAND, stroke: SLATE },
            { x: 426, y: 12, w: 98, h: 102, label: 'MM', bg: SAND_ALT, stroke: SLATE },
          ].map((b, i) => (
            <g key={b.label}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="5" fill={b.bg} stroke={b.stroke} strokeWidth="1.6" />
              <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 5} textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>{b.label}</text>
              {i < 4 && (
                <line x1={b.x + b.w + 2} y1="66" x2={b.x + b.w + 28} y2="66" stroke={MUTED} strokeWidth="1.6" markerStart={arr} markerEnd={arr} />
              )}
            </g>
          ))}
        </svg>
      );

    case 'l7-cache-read-flowchart':
      return (
        <svg viewBox="0 0 540 245" className="h-auto w-full" role="img" aria-label="Cache Read Operation flowchart showing hit and miss branches">
          <ArrowDefs idPrefix={prefix} />
          <rect x="92" y="10" width="90" height="24" rx="12" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.4" />
          <text x="137" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>START</text>
          <line x1="137" y1="34" x2="137" y2="50" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />

          <rect x="64" y="52" width="146" height="32" rx="4" fill="#fff" stroke={SLATE} strokeWidth="1.5" />
          <text x="137" y="72" textAnchor="middle" fontSize="10" fontWeight="600" fill={SLATE}>Receive RA from CPU</text>
          <line x1="137" y1="84" x2="137" y2="100" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />

          <polygon points="82,102 192,102 212,122 192,142 82,142 62,122" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="137" y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={TEAL}>Block with RA</text>
          <text x="137" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={TEAL}>in cache?</text>

          {/* Hit branch */}
          <line x1="137" y1="142" x2="137" y2="162" stroke="#059669" strokeWidth="1.6" markerEnd={arrT} />
          <text x="155" y="156" fontSize="9.5" fontWeight="700" fill="#059669">Hit</text>
          <rect x="62" y="164" width="150" height="32" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
          <text x="137" y="184" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#065F46">Deliver RA word to CPU</text>
          <line x1="137" y1="196" x2="137" y2="213" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />

          {/* Miss branch */}
          <line x1="212" y1="122" x2="294" y2="122" stroke={ROSE} strokeWidth="1.6" markerEnd={arrR} />
          <text x="252" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={ROSE}>Miss</text>
          <rect x="298" y="106" width="194" height="32" rx="4" fill={ROSE_SOFT} stroke={ROSE} strokeWidth="1.4" />
          <text x="395" y="126" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={ROSE}>Access MM for block with RA</text>
          <line x1="395" y1="138" x2="395" y2="160" stroke={MUTED} strokeWidth="1.5" markerEnd={arr} />
          <rect x="298" y="162" width="194" height="32" rx="4" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="395" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill={AMBER}>Next steps: ?</text>

          <path d="M 395 194 L 395 225 L 185 225" fill="none" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <rect x="92" y="214" width="90" height="24" rx="12" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.4" />
          <text x="137" y="230" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>DONE</text>
        </svg>
      );

    case 'l7-cache-org':
      return (
        <svg viewBox="0 0 540 198" className="h-auto w-full" role="img" aria-label="Typical Cache Organization block diagram with Processor, Cache, Address buffer, Data buffer, and System Bus">
          <ArrowDefs idPrefix={prefix} />
          <rect x="30" y="22" width="106" height="154" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
          <text x="83" y="103" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065F46">Processor</text>

          <rect x="218" y="64" width="98" height="72" rx="6" fill={SAND} stroke={SLATE} strokeWidth="1.6" />
          <text x="267" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>Cache</text>

          {/* Address line */}
          <line x1="136" y1="38" x2="394" y2="38" stroke={SLATE} strokeWidth="1.6" markerEnd={arr} />
          <line x1="267" y1="38" x2="267" y2="62" stroke={SLATE} strokeWidth="1.5" markerEnd={arr} />
          <text x="200" y="32" textAnchor="middle" fontSize="10" fill={MUTED}>Address</text>

          {/* Address buffer */}
          <rect x="398" y="20" width="44" height="36" rx="4" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.5" />
          <text x="420" y="69" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={AMBER}>Address buffer</text>
          <line x1="442" y1="38" x2="484" y2="38" stroke={SLATE} strokeWidth="1.6" markerEnd={arr} />

          {/* Control lines */}
          <line x1="138" y1="100" x2="216" y2="100" stroke={TEAL} strokeWidth="1.5" markerStart={arrT} markerEnd={arrT} />
          <text x="177" y="93" textAnchor="middle" fontSize="9.8" fill={TEAL}>Control</text>
          <line x1="318" y1="100" x2="484" y2="100" stroke={TEAL} strokeWidth="1.5" markerStart={arrT} markerEnd={arrT} />
          <text x="401" y="93" textAnchor="middle" fontSize="9.8" fill={TEAL}>Control</text>

          {/* Data line */}
          <line x1="138" y1="160" x2="394" y2="160" stroke={SLATE} strokeWidth="1.6" markerStart={arr} markerEnd={arr} />
          <line x1="267" y1="138" x2="267" y2="160" stroke={SLATE} strokeWidth="1.5" markerStart={arr} markerEnd={arr} />
          <text x="200" y="176" textAnchor="middle" fontSize="10" fill={MUTED}>Data</text>

          {/* Data buffer */}
          <rect x="398" y="142" width="44" height="36" rx="4" fill={AMBER_SOFT} stroke="#D97706" strokeWidth="1.5" />
          <text x="420" y="191" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={AMBER}>Data buffer</text>
          <line x1="444" y1="160" x2="484" y2="160" stroke={SLATE} strokeWidth="1.6" markerStart={arr} markerEnd={arr} />

          {/* System Bus */}
          <line x1="488" y1="16" x2="488" y2="182" stroke={SLATE} strokeWidth="5" />
          <text x="506" y="100" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE} transform="rotate(-90 506 100)">System Bus</text>
        </svg>
      );

    case 'l7-tav-graph':
      return (
        <svg viewBox="0 0 500 218" className="h-auto w-full" role="img" aria-label="Linear graph of Average Access Time T_av versus Hit Ratio H from 0 to 1">
          <ArrowDefs idPrefix={prefix} />
          {/* Axes */}
          <line x1="90" y1="178" x2="430" y2="178" stroke={SLATE} strokeWidth="1.8" />
          <line x1="90" y1="178" x2="90" y2="24" stroke={SLATE} strokeWidth="1.8" markerEnd={arr} />
          <text x="260" y="206" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>Hit Ratio (H)</text>
          <text x="28" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE} transform="rotate(-90 28 102)">Average Access Time (T_av)</text>

          {/* Dashed reference guides */}
          <line x1="90" y1="148" x2="395" y2="148" stroke={BORDER} strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="395" y1="148" x2="395" y2="178" stroke={BORDER} strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="80" y="152" textAnchor="end" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>T_c</text>
          <text x="80" y="72" textAnchor="end" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>T_m</text>
          <line x1="85" y1="68" x2="95" y2="68" stroke={SLATE} strokeWidth="1.4" />
          <text x="90" y="193" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>0</text>
          <text x="395" y="193" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>1</text>

          {/* Line from (0, T_c+T_m) at y=38 (distance 140 = 110 + 30) to (1, T_c) at y=148 */}
          <line x1="90" y1="38" x2="395" y2="148" stroke={ROSE} strokeWidth="3" />
          <circle cx="90" cy="38" r="5" fill={ROSE} />
          <circle cx="395" cy="148" r="5" fill={TEAL} />
          <text x="102" y="36" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={ROSE}>(0, ?)</text>
          <text x="404" y="146" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={TEAL}>(1, ?)</text>
          <text x="256" y="84" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill={SLATE} transform="rotate(19.8 256 84)">T_av = T_c + (1 − H) T_m</text>
        </svg>
      );

    case 'l89-direct-tiny':
      return (
        <svg viewBox="0 0 540 165" className="h-auto w-full" role="img" aria-label="Direct Mapping Tiny Example address split for 32B main memory, 16B cache, and 4B blocks">
          <rect x="20" y="18" width="500" height="32" rx="6" fill={SAND_ALT} stroke={BORDER} />
          <text x="270" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>
            32 B Main Memory (M = 8 blocks)  ·  16 B Cache (m = 4 lines)  ·  4 B Block
          </text>

          {/* Outer brackets */}
          <path d="M 72 78 L 72 70 L 340 70 L 340 78" fill="none" stroke={MUTED} strokeWidth="1.4" />
          <text x="206" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={MUTED}>Block # (s = 3 bits)</text>
          <path d="M 346 78 L 346 70 L 468 70 L 468 78" fill="none" stroke={MUTED} strokeWidth="1.4" />
          <text x="407" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={MUTED}>Word # (w = 2 bits)</text>

          {/* Address boxes */}
          <rect x="72" y="84" width="90" height="44" rx="5" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.6" />
          <text x="117" y="111" textAnchor="middle" fontSize="16" fontFamily="monospace" fontWeight="700" fill={AMBER}>1</text>

          <rect x="166" y="84" width="174" height="44" rx="5" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" strokeDasharray="5 3" />
          <text x="253" y="111" textAnchor="middle" fontSize="16" fontFamily="monospace" fontWeight="700" fill={TEAL}>??</text>

          <rect x="346" y="84" width="122" height="44" rx="5" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.6" />
          <text x="407" y="111" textAnchor="middle" fontSize="16" fontFamily="monospace" fontWeight="700" fill={SLATE}>10</text>

          {/* Bottom labels */}
          <text x="117" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>Tag (s − r = 1b)</text>
          <text x="253" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={TEAL}>Line (r = 2b)</text>
          <text x="407" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Word (w = 2b)</text>
        </svg>
      );

    case 'l89-direct-hex':
      return (
        <svg viewBox="0 0 560 176" className="h-auto w-full" role="img" aria-label="24-bit hexadecimal address (16339C) split into Tag, Line or Set, and Word fields">
          <rect x="20" y="14" width="520" height="30" rx="6" fill={SAND_ALT} stroke={BORDER} />
          <text x="280" y="33" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={SLATE}>
            Big Example: 16 MB MM  ·  64 KB Cache  ·  4 B Block  ·  24-bit Address (16339C)₁₆
          </text>

          {/* Hex digits row */}
          {[
            { x: 42, hex: '1', bin: '0001' },
            { x: 122, hex: '6', bin: '0110' },
            { x: 202, hex: '3', bin: '0011' },
            { x: 282, hex: '3', bin: '0011' },
            { x: 362, hex: '9', bin: '1001' },
            { x: 442, hex: 'C', bin: '1100' },
          ].map((d) => (
            <g key={`${d.x}-${d.hex}`}>
              <rect x={d.x} y="56" width="76" height="22" rx="4" fill="#FFFFFF" stroke={BORDER} />
              <text x={d.x + 38} y="71" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
                {d.hex}₁₆
              </text>
              <rect x={d.x} y="82" width="76" height="30" rx="4" fill={SAND} stroke={SLATE} strokeWidth="1.2" />
              <text x={d.x + 38} y="102" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill={SLATE}>
                {d.bin}
              </text>
            </g>
          ))}

          {/* Bit position markers */}
          <text x="42" y="127" fontSize="9" fontFamily="monospace" fill={LIGHT}>MSB (bit 23)</text>
          <text x="518" y="127" textAnchor="end" fontSize="9" fontFamily="monospace" fill={LIGHT}>LSB (bit 0)</text>

          {/* Field width guide bars */}
          <rect x="42" y="138" width="156" height="26" rx="4" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.2" />
          <text x="120" y="155" textAnchor="middle" fontSize="10" fontWeight="700" fill={AMBER}>Direct Tag: 8 bits</text>

          <rect x="202" y="138" width="276" height="26" rx="4" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.2" />
          <text x="340" y="155" textAnchor="middle" fontSize="10" fontWeight="700" fill={TEAL}>Direct Line: 14 bits</text>

          <rect x="482" y="138" width="36" height="26" rx="4" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.2" />
          <text x="500" y="155" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={SLATE}>2b</text>
        </svg>
      );

    case 'l89-assoc-format':
      return (
        <svg viewBox="0 0 540 168" className="h-auto w-full" role="img" aria-label="Fully associative cache mapping address format and tag comparison">
          <ArrowDefs idPrefix={prefix} />
          {/* Address format */}
          <text x="20" y="28" fontSize="11" fontWeight="700" fill={SLATE}>Memory Address (s + w bits)</text>
          <rect x="20" y="38" width="340" height="40" rx="5" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.6" />
          <text x="190" y="62" textAnchor="middle" fontSize="12" fontWeight="700" fill={AMBER}>Tag (s bits = MM Block #)</text>
          <rect x="364" y="38" width="156" height="40" rx="5" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.6" />
          <text x="442" y="62" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>Word (w bits)</text>

          {/* Compare block */}
          <path d="M 190 78 L 190 102" stroke={AMBER} strokeWidth="1.6" markerEnd={arr} />
          <rect x="60" y="106" width="260" height="44" rx="6" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.5" />
          <text x="190" y="125" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={TEAL}>Compare Against EVERY Cache Line Tag</text>
          <text x="190" y="140" textAnchor="middle" fontSize="9.5" fill={MUTED}>Tag uniquely identifies a Main Memory block</text>

          {/* Note */}
          <rect x="364" y="106" width="156" height="44" rx="6" fill={SAND_ALT} stroke={BORDER} />
          <text x="442" y="125" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Block Placement</text>
          <text x="442" y="140" textAnchor="middle" fontSize="9.5" fill={MUTED}>Any cache line</text>
        </svg>
      );

    case 'l89-setassoc-format':
      return (
        <svg viewBox="0 0 540 176" className="h-auto w-full" role="img" aria-label="k-way set-associative cache mapping address format and set layout">
          <ArrowDefs idPrefix={prefix} />
          {/* Outer brackets */}
          <path d="M 24 44 L 24 36 L 386 36 L 386 44" fill="none" stroke={MUTED} strokeWidth="1.3" />
          <text x="205" y="29" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={MUTED}>Block # (s bits)</text>
          <path d="M 392 44 L 392 36 L 516 36 L 516 44" fill="none" stroke={MUTED} strokeWidth="1.3" />
          <text x="454" y="29" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={MUTED}>Word (w bits)</text>

          {/* Address fields */}
          <rect x="24" y="48" width="180" height="40" rx="5" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.6" />
          <text x="114" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMBER}>Tag (s − d bits)</text>

          <rect x="208" y="48" width="178" height="40" rx="5" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="297" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEAL}>Set # (d bits)</text>

          <rect x="392" y="48" width="124" height="40" rx="5" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.6" />
          <text x="454" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>Word (w bits)</text>

          {/* Arrows & neutral set layout schematic */}
          <path d="M 297 88 L 297 104" stroke={TEAL} strokeWidth="1.6" markerEnd={arrT} />
          {[
            { x: 24, label: 'Set 0' },
            { x: 162, label: 'Set 1' },
            { x: 378, label: 'Set v−1' },
          ].map((s) => (
            <g key={s.label}>
              <rect x={s.x} y="108" width="132" height="52" rx="5" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.4" />
              <text x={s.x + 66} y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill={TEAL}>{s.label}</text>
              <line x1={s.x + 8} y1="131" x2={s.x + 124} y2="131" stroke={BORDER} strokeWidth="1" />
              <rect x={s.x + 10} y="136" width="24" height="16" rx="2" fill={TEAL_SOFT} stroke={TEAL_BORDER} />
              <rect x={s.x + 38} y="136" width="24" height="16" rx="2" fill={TEAL_SOFT} stroke={TEAL_BORDER} />
              <text x={s.x + 76} y="148" textAnchor="middle" fontSize="10" fill={LIGHT}>…</text>
              <rect x={s.x + 92} y="136" width="30" height="16" rx="2" fill={TEAL_SOFT} stroke={TEAL_BORDER} />
              <text x={s.x + 107} y="147.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fill={TEAL}>k</text>
            </g>
          ))}
          <text x="336" y="138" textAnchor="middle" fontSize="16" fontWeight="700" fill={LIGHT}>…</text>
        </svg>
      );

    case 'l89-multilevel':
      return (
        <svg viewBox="0 0 540 164" className="h-auto w-full" role="img" aria-label="Three-level cache hierarchy connecting CPU to L1, L2, L3 caches, and Main Memory">
          <ArrowDefs idPrefix={prefix} />
          {/* CPU */}
          <rect x="16" y="48" width="76" height="62" rx="6" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.8" />
          <text x="54" y="83" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEAL}>CPU</text>

          {/* L1 */}
          <rect x="122" y="54" width="66" height="50" rx="5" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.6" />
          <text x="155" y="75" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>L1</text>
          <text x="155" y="92" textAnchor="middle" fontSize="9" fill={TEAL}>Fastest</text>

          {/* L2 */}
          <rect x="218" y="42" width="76" height="74" rx="5" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.6" />
          <text x="256" y="75" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>L2</text>
          <text x="256" y="92" textAnchor="middle" fontSize="9" fill={MUTED}>Fast</text>

          {/* L3 */}
          <rect x="324" y="30" width="84" height="98" rx="5" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.6" />
          <text x="366" y="75" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>L3</text>
          <text x="366" y="92" textAnchor="middle" fontSize="9" fill={MUTED}>Less fast</text>

          {/* MM */}
          <rect x="438" y="16" width="86" height="126" rx="6" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.8" />
          <text x="481" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMBER}>Main</text>
          <text x="481" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMBER}>Memory</text>
          <text x="481" y="106" textAnchor="middle" fontSize="9" fill={MUTED}>Slow</text>

          {/* Connectors */}
          {[
            [92, 122],
            [188, 218],
            [294, 324],
            [408, 438],
          ].map(([x1, x2]) => (
            <line key={x1} x1={x1} y1="79" x2={x2} y2="79" stroke={MUTED} strokeWidth="1.6" markerStart={arr} markerEnd={arr} />
          ))}

          {/* Trend bar */}
          <line x1="122" y1="149" x2="420" y2="149" stroke={LIGHT} strokeWidth="1.2" markerEnd={arr} />
          <text x="270" y="160" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={MUTED}>
            Increasing size &amp; access time · Decreasing speed (closer to CPU = faster)
          </text>
        </svg>
      );

    case 'l10-hierarchy':
      return (
        <svg viewBox="0 0 540 212" className="h-auto w-full" role="img" aria-label="Constituent elements of program execution hierarchy from Program Execution down to micro-operations">
          {/* Level 1 */}
          <rect x="175" y="12" width="190" height="30" rx="5" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="270" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEAL}>Program Execution</text>

          {/* Connectors L1 -> L2 */}
          <line x1="270" y1="42" x2="90" y2="68" stroke={MUTED} strokeWidth="1.3" />
          <line x1="270" y1="42" x2="270" y2="68" stroke={MUTED} strokeWidth="1.3" />
          <line x1="270" y1="42" x2="450" y2="68" stroke={MUTED} strokeWidth="1.3" />

          {/* Level 2 */}
          <rect x="20" y="68" width="140" height="28" rx="5" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.4" />
          <text x="90" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Instruction Cycle</text>
          <rect x="200" y="68" width="140" height="28" rx="5" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <text x="270" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Instruction Cycle</text>
          <rect x="380" y="68" width="140" height="28" rx="5" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.4" />
          <text x="450" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>Instruction Cycle</text>

          {/* Connectors L2 -> L3 */}
          <line x1="270" y1="96" x2="108" y2="122" stroke={MUTED} strokeWidth="1.3" />
          <line x1="270" y1="96" x2="216" y2="122" stroke={MUTED} strokeWidth="1.3" />
          <line x1="270" y1="96" x2="324" y2="122" stroke={MUTED} strokeWidth="1.3" />
          <line x1="270" y1="96" x2="432" y2="122" stroke={MUTED} strokeWidth="1.3" />

          {/* Level 3: Subcycles */}
          {[
            { x: 64, label: 'Fetch' },
            { x: 172, label: 'Indirect' },
            { x: 280, label: 'Execute' },
            { x: 388, label: 'Interrupt' },
          ].map((s) => (
            <g key={s.label}>
              <rect x={s.x} y="122" width="88" height="26" rx="4" fill="#FFFFFF" stroke={TEAL} strokeWidth="1.3" />
              <text x={s.x + 44} y="139" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>{s.label}</text>
            </g>
          ))}

          {/* Connectors L3 -> L4 steps/uops */}
          <line x1="108" y1="148" x2="62" y2="170" stroke={MUTED} strokeWidth="1.2" />
          <line x1="108" y1="148" x2="122" y2="170" stroke={MUTED} strokeWidth="1.2" />
          <line x1="108" y1="148" x2="168" y2="170" stroke={MUTED} strokeWidth="1.2" />
          <line x1="216" y1="148" x2="226" y2="170" stroke={MUTED} strokeWidth="1.2" />
          <line x1="216" y1="148" x2="274" y2="170" stroke={MUTED} strokeWidth="1.2" />

          {/* Dashed step boxes */}
          <rect x="40" y="166" width="44" height="26" rx="4" fill="none" stroke={AMBER} strokeDasharray="3 2" strokeWidth="1.2" />
          <rect x="96" y="166" width="96" height="26" rx="4" fill="none" stroke={AMBER} strokeDasharray="3 2" strokeWidth="1.2" />
          <rect x="204" y="166" width="44" height="26" rx="4" fill="none" stroke={AMBER} strokeDasharray="3 2" strokeWidth="1.2" />
          <rect x="252" y="166" width="44" height="26" rx="4" fill="none" stroke={AMBER} strokeDasharray="3 2" strokeWidth="1.2" />

          {[44, 100, 148, 208, 256].map((x) => (
            <g key={x}>
              <rect x={x} y="170" width="36" height="18" rx="3" fill={SAND_ALT} stroke={BORDER} />
              <text x={x + 18} y="182" textAnchor="middle" fontSize="9.2" fontFamily="monospace" fontWeight="700" fill={SLATE}>μOP</text>
            </g>
          ))}
          <text x="62" y="202" textAnchor="middle" fontSize="8.8" fill={AMBER} fontWeight="700">Step 1</text>
          <text x="144" y="202" textAnchor="middle" fontSize="8.8" fill={AMBER} fontWeight="700">Step 2</text>
          <text x="226" y="202" textAnchor="middle" fontSize="8.8" fill={AMBER} fontWeight="700">Step</text>
          <text x="274" y="202" textAnchor="middle" fontSize="8.8" fill={AMBER} fontWeight="700">Step</text>
        </svg>
      );

    case 'l10-icc-flowchart':
      return (
        <svg viewBox="0 0 560 248" className="h-auto w-full" role="img" aria-label="Instruction Cycle Code ICC state flowchart showing 00 Fetch, 01 Indirect, 10 Execute, and 11 Interrupt transitions">
          <ArrowDefs idPrefix={prefix} />
          {/* Top loop bar */}
          <path d="M 526 226 L 526 16 L 280 16 L 280 28" fill="none" stroke={SLATE} strokeWidth="1.5" markerEnd={arr} />

          {/* ICC decision hexagon */}
          <polygon points="242,46 254,30 306,30 318,46 306,62 254,62" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="280" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL}>ICC?</text>

          {/* Branch 11: Interrupt */}
          <path d="M 242 46 L 74 46 L 74 80" fill="none" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <text x="140" y="40" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill={ROSE}>11 (Interrupt)</text>
          <rect x="24" y="84" width="100" height="32" rx="4" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.4" />
          <text x="74" y="104" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={SLATE}>Setup interrupt</text>
          <line x1="74" y1="116" x2="74" y2="152" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <rect x="34" y="156" width="80" height="24" rx="4" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.3" />
          <text x="74" y="172" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>ICC = 00</text>
          <line x1="74" y1="180" x2="74" y2="226" stroke={SLATE} strokeWidth="1.4" />

          {/* Branch 10: Execute */}
          <path d="M 262 62 L 262 72 L 198 72 L 198 80" fill="none" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <text x="200" y="68" textAnchor="end" fontSize="9.2" fontFamily="monospace" fontWeight="700" fill={SLATE}>10 (Exec)</text>
          <rect x="148" y="84" width="100" height="32" rx="4" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.4" />
          <text x="198" y="104" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={SLATE}>Execute Op</text>
          <line x1="198" y1="116" x2="198" y2="132" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <polygon points="154,148 164,134 232,134 242,148 232,162 164,162" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.2" />
          <text x="198" y="151" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={AMBER}>Int enabled?</text>
          <path d="M 164 162 L 164 176 L 154 176 L 154 184" fill="none" stroke={MUTED} strokeWidth="1.2" markerEnd={arr} />
          <text x="146" y="176" textAnchor="end" fontSize="8.2" fill={MUTED}>Yes</text>
          <rect x="122" y="186" width="66" height="22" rx="4" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.2" />
          <text x="155" y="201" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={SLATE}>ICC = 11</text>
          <line x1="155" y1="208" x2="155" y2="226" stroke={SLATE} strokeWidth="1.4" />
          <path d="M 232 162 L 232 176 L 242 176 L 242 184" fill="none" stroke={MUTED} strokeWidth="1.2" markerEnd={arr} />
          <text x="248" y="176" fontSize="8.2" fill={MUTED}>No</text>
          <rect x="208" y="186" width="66" height="22" rx="4" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.2" />
          <text x="241" y="201" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={SLATE}>ICC = 00</text>
          <line x1="241" y1="208" x2="241" y2="226" stroke={SLATE} strokeWidth="1.4" />

          {/* Branch 01: Indirect */}
          <path d="M 296 62 L 296 72 L 328 72 L 328 80" fill="none" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <text x="332" y="68" fontSize="9.2" fontFamily="monospace" fontWeight="700" fill={SLATE}>01 (Ind)</text>
          <rect x="282" y="84" width="92" height="32" rx="4" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.4" />
          <text x="328" y="104" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={SLATE}>Read address</text>
          <line x1="328" y1="116" x2="328" y2="152" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <rect x="288" y="156" width="80" height="24" rx="4" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.3" />
          <text x="328" y="172" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>ICC = 10</text>
          <line x1="328" y1="180" x2="328" y2="226" stroke={SLATE} strokeWidth="1.4" />

          {/* Branch 00: Fetch */}
          <path d="M 318 46 L 454 46 L 454 80" fill="none" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <text x="415" y="40" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill={TEAL}>00 (Fetch)</text>
          <rect x="404" y="84" width="100" height="32" rx="4" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.4" />
          <text x="454" y="104" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={SLATE}>Fetch inst.</text>
          <line x1="454" y1="116" x2="454" y2="132" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <polygon points="410,148 420,134 488,134 498,148 488,162 420,162" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.2" />
          <text x="454" y="151" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={AMBER}>Indirect?</text>
          <path d="M 420 162 L 420 176 L 410 176 L 410 184" fill="none" stroke={MUTED} strokeWidth="1.2" markerEnd={arr} />
          <text x="404" y="176" textAnchor="end" fontSize="8.2" fill={MUTED}>No</text>
          <rect x="378" y="186" width="66" height="22" rx="4" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.2" />
          <text x="411" y="201" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={SLATE}>ICC = 10</text>
          <line x1="411" y1="208" x2="411" y2="226" stroke={SLATE} strokeWidth="1.4" />
          <path d="M 488 162 L 488 176 L 496 176 L 496 184" fill="none" stroke={MUTED} strokeWidth="1.2" markerEnd={arr} />
          <text x="502" y="176" fontSize="8.2" fill={MUTED}>Yes</text>
          <rect x="462" y="186" width="66" height="22" rx="4" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.2" />
          <text x="495" y="201" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={SLATE}>ICC = 01</text>
          <line x1="495" y1="208" x2="495" y2="226" stroke={SLATE} strokeWidth="1.4" />

          {/* Bottom return bus */}
          <line x1="74" y1="226" x2="526" y2="226" stroke={SLATE} strokeWidth="1.5" />
        </svg>
      );

    case 'l10-cu-model':
      return (
        <svg viewBox="0 0 540 202" className="h-auto w-full" role="img" aria-label="Control Unit model showing inputs (Instruction Register, Flags, Clock, Control signals from bus) and outputs (Internal CPU signals, Control bus signals)">
          <ArrowDefs idPrefix={prefix} />
          {/* IR */}
          <rect x="190" y="14" width="144" height="28" rx="4" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.5" />
          <text x="262" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={SLATE}>Instruction Register (IR)</text>
          <line x1="262" y1="42" x2="262" y2="68" stroke={TEAL} strokeWidth="2.2" markerEnd={arrT} />

          {/* Control Unit */}
          <rect x="164" y="72" width="196" height="106" rx="8" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="2" />
          <text x="262" y="119" textAnchor="middle" fontSize="14" fontWeight="700" fill={TEAL}>Control Unit</text>
          <text x="262" y="137" textAnchor="middle" fontSize="10" fill={MUTED}>(CU)</text>

          {/* Left inputs: Flags & Clock */}
          <line x1="74" y1="98" x2="160" y2="98" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <line x1="74" y1="112" x2="160" y2="112" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <text x="64" y="109" textAnchor="end" fontSize="11" fontWeight="700" fill={SLATE}>Flags</text>

          <line x1="74" y1="152" x2="160" y2="152" stroke={MUTED} strokeWidth="1.8" markerEnd={arr} />
          <text x="64" y="156" textAnchor="end" fontSize="11" fontWeight="700" fill={SLATE}>Clock</text>

          {/* Right outputs & Control Bus */}
          <line x1="360" y1="94" x2="418" y2="94" stroke={TEAL} strokeWidth="2" markerEnd={arrT} />
          <text x="390" y="84" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={TEAL}>Internal CPU</text>
          <text x="390" y="110" textAnchor="middle" fontSize="9" fill={MUTED}>control signals</text>

          <line x1="484" y1="132" x2="364" y2="132" stroke={AMBER} strokeWidth="1.8" markerEnd={arr} />
          <text x="424" y="124" textAnchor="middle" fontSize="9" fontWeight="600" fill={AMBER}>From control bus</text>

          <line x1="360" y1="164" x2="480" y2="164" stroke={SLATE} strokeWidth="1.8" markerEnd={arr} />
          <text x="420" y="182" textAnchor="middle" fontSize="9" fontWeight="600" fill={SLATE}>To control bus</text>

          {/* Control Bus bar */}
          <rect x="486" y="18" width="32" height="168" rx="4" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.6" />
          <text x="502" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE} transform="rotate(-90 502 102)">Control Bus</text>
        </svg>
      );

    case 'l10-single-bus':
    case 'l10-single-bus-masked': {
      const masked = id === 'l10-single-bus-masked';
      return (
        <svg viewBox="0 0 540 228" className="h-auto w-full" role="img" aria-label="Single internal CPU bus connecting IR, PC, MAR, MBR, AC, temporary registers, and the ALU">
          <ArrowDefs idPrefix={prefix} />
          {/* Internal CPU Bus vertical bar */}
          <rect x="330" y="16" width="34" height="196" rx="4" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.8" />
          <text x="347" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE} transform="rotate(-90 347 114)">Internal CPU Bus</text>

          {/* Stacked registers */}
          {[
            { y: 18, h: 24, label: 'CU', fill: TEAL_SOFT, stroke: TEAL },
            { y: 46, h: 24, label: 'IR', fill: '#FFFFFF', stroke: SLATE },
            { y: 74, h: 24, label: 'PC', fill: '#FFFFFF', stroke: SLATE },
            { y: 102, h: 24, label: 'MAR', fill: '#FFFFFF', stroke: SLATE },
            { y: 130, h: 24, label: 'MBR', fill: '#FFFFFF', stroke: SLATE },
            { y: 158, h: 24, label: 'AC', fill: '#FFFFFF', stroke: SLATE },
          ].map((r) => (
            <g key={r.label}>
              <rect x="200" y={r.y} width="76" height={r.h} rx="4" fill={r.fill} stroke={r.stroke} strokeWidth="1.5" />
              <text x="238" y={r.y + 16} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={SLATE}>{r.label}</text>
              <line
                x1="278"
                y1={r.y + 12}
                x2="328"
                y2={r.y + 12}
                stroke={MUTED}
                strokeWidth="1.3"
                markerStart={arr}
                markerEnd={r.label === 'MAR' ? undefined : arr}
              />
            </g>
          ))}

          {/* Temp Y, ALU, Z */}
          <rect x="396" y="114" width="66" height="24" rx="4" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.5" strokeDasharray={masked ? '4 2' : undefined} />
          <text x="429" y="130" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>{masked ? 'Temp (?)' : 'Temp Y'}</text>
          <line x1="364" y1="126" x2="394" y2="126" stroke={AMBER} strokeWidth="1.4" markerEnd={arr} />

          <rect x="396" y="148" width="66" height="28" rx="4" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.6" />
          <text x="429" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL}>ALU</text>
          <line x1="429" y1="138" x2="429" y2="146" stroke={AMBER} strokeWidth="1.4" markerEnd={arr} />
          <line x1="364" y1="162" x2="394" y2="162" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />

          <rect x="396" y="186" width="66" height="24" rx="4" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.5" strokeDasharray={masked ? '4 2' : undefined} />
          <text x="429" y="202" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={AMBER}>{masked ? 'Temp (?)' : 'Temp Z'}</text>
          <line x1="429" y1="176" x2="429" y2="184" stroke={TEAL} strokeWidth="1.4" markerEnd={arr} />
          <line x1="396" y1="198" x2="366" y2="198" stroke={AMBER} strokeWidth="1.4" markerEnd={arr} />

          {/* External bus labels */}
          <line x1="198" y1="114" x2="120" y2="114" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <text x="114" y="118" textAnchor="end" fontSize="9.8" fontWeight="600" fill={MUTED}>Address lines</text>
          <line x1="120" y1="142" x2="198" y2="142" stroke={MUTED} strokeWidth="1.4" markerStart={arr} markerEnd={arr} />
          <text x="114" y="146" textAnchor="end" fontSize="9.8" fontWeight="600" fill={MUTED}>Data lines</text>
        </svg>
      );
    }

    case 'l10-hardwired':
      return (
        <svg viewBox="0 0 540 206" className="h-auto w-full" role="img" aria-label="Hardwired control unit block diagram with IR Decoder, ICC P Q, Timing generator T1..Tn, Flags, and Core Logic producing C0..Cm">
          <ArrowDefs idPrefix={prefix} />
          {/* Outer CU dashed box */}
          <rect x="108" y="42" width="334" height="142" rx="8" fill="none" stroke={BORDER} strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="110" y="34" fontSize="9.8" fontWeight="700" fill={MUTED}>Hardwired Control Unit</text>

          {/* IR */}
          <rect x="266" y="10" width="132" height="24" rx="4" fill={SAND_ALT} stroke={SLATE} strokeWidth="1.4" />
          <text x="332" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill={SLATE}>Instruction Register</text>
          <line x1="332" y1="34" x2="332" y2="48" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />

          {/* Decoder */}
          <polygon points="274,50 390,50 404,76 260,76" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.5" />
          <text x="332" y="67" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={SLATE}>Decoder</text>
          <line x1="296" y1="76" x2="296" y2="96" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <line x1="332" y1="76" x2="332" y2="96" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <line x1="368" y1="76" x2="368" y2="96" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <text x="284" y="88" fontSize="8.8" fontFamily="monospace" fill={SLATE}>I₀</text>
          <text x="320" y="88" fontSize="8.8" fontFamily="monospace" fill={SLATE}>I₁</text>
          <text x="374" y="88" fontSize="8.8" fontFamily="monospace" fill={SLATE}>Iₖ</text>

          {/* ICC */}
          <rect x="176" y="54" width="60" height="24" rx="4" fill={AMBER_SOFT} stroke={AMBER} strokeWidth="1.4" />
          <text x="206" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill={AMBER}>ICC</text>
          <line x1="194" y1="78" x2="194" y2="104" stroke={AMBER} strokeWidth="1.3" />
          <line x1="194" y1="104" x2="246" y2="104" stroke={AMBER} strokeWidth="1.3" markerEnd={arr} />
          <line x1="218" y1="78" x2="218" y2="114" stroke={AMBER} strokeWidth="1.3" />
          <line x1="218" y1="114" x2="246" y2="114" stroke={AMBER} strokeWidth="1.3" markerEnd={arr} />
          <text x="184" y="96" fontSize="9" fontFamily="monospace" fontWeight="700" fill={AMBER}>P</text>
          <text x="224" y="96" fontSize="9" fontFamily="monospace" fontWeight="700" fill={AMBER}>Q</text>

          {/* Timing Generator */}
          <rect x="120" y="98" width="68" height="72" rx="5" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.5" />
          <text x="154" y="131" textAnchor="middle" fontSize="9.6" fontWeight="700" fill={SLATE}>Timing</text>
          <text x="154" y="144" textAnchor="middle" fontSize="9.6" fontWeight="700" fill={SLATE}>Gen.</text>
          <line x1="56" y1="134" x2="116" y2="134" stroke={MUTED} strokeWidth="1.6" markerEnd={arr} />
          <text x="48" y="138" textAnchor="end" fontSize="10.5" fontWeight="700" fill={SLATE}>Clock</text>
          <line x1="188" y1="128" x2="246" y2="128" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <line x1="188" y1="142" x2="246" y2="142" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <line x1="188" y1="160" x2="246" y2="160" stroke={MUTED} strokeWidth="1.3" markerEnd={arr} />
          <text x="217" y="125" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill={SLATE}>T₁</text>
          <text x="217" y="139" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill={SLATE}>T₂</text>
          <text x="217" y="157" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill={SLATE}>Tₙ</text>

          {/* Core Logic */}
          <rect x="250" y="98" width="166" height="72" rx="6" fill={TEAL_SOFT} stroke={TEAL} strokeWidth="1.8" />
          <text x="333" y="131" textAnchor="middle" fontSize="12" fontWeight="700" fill={TEAL}>Core Logic</text>
          <text x="333" y="147" textAnchor="middle" fontSize="9.4" fill={MUTED}>(Boolean expressions)</text>

          {/* Flags input */}
          <line x1="484" y1="124" x2="420" y2="124" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <line x1="484" y1="144" x2="420" y2="144" stroke={MUTED} strokeWidth="1.4" markerEnd={arr} />
          <text x="492" y="138" fontSize="10.5" fontWeight="700" fill={SLATE}>Flags</text>

          {/* Output signals */}
          <line x1="290" y1="170" x2="290" y2="196" stroke={TEAL} strokeWidth="1.6" markerEnd={arrT} />
          <line x1="332" y1="170" x2="332" y2="196" stroke={TEAL} strokeWidth="1.6" markerEnd={arrT} />
          <line x1="376" y1="170" x2="376" y2="196" stroke={TEAL} strokeWidth="1.6" markerEnd={arrT} />
          <text x="278" y="198" textAnchor="end" fontSize="9" fontFamily="monospace" fontWeight="700" fill={TEAL}>C₀</text>
          <text x="320" y="198" textAnchor="end" fontSize="9" fontFamily="monospace" fontWeight="700" fill={TEAL}>C₁</text>
          <text x="386" y="198" fontSize="9" fontFamily="monospace" fontWeight="700" fill={TEAL}>Cₘ</text>
        </svg>
      );

    default:
      return null;
  }
}

export function DiagramFigure({ diagramId, caption }: DiagramFigureProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const inlineSvg = renderDiagramSvg(diagramId, `inline-${diagramId}`);
  if (!inlineSvg) return null;

  return (
    <>
      <figure className="mt-3 overflow-hidden rounded-lg border border-[#E6E2D8] bg-[#FAF8F5]">
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          className="group relative block w-full cursor-zoom-in p-2.5 text-left transition-colors hover:bg-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F766E] sm:p-3"
          aria-label={`Enlarge diagram: ${caption ?? diagramId}`}
        >
          {inlineSvg}
          <span className="mt-1.5 flex items-center justify-between gap-2 border-t border-[#E6E2D8]/80 pt-1.5 text-[11px] text-[#64748B]">
            <span className="font-medium leading-snug">{caption ?? 'Lecture reference diagram'}</span>
            <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#0F766E] group-hover:underline">
              <Maximize2 className="h-3 w-3" />
              <span>Zoom &amp; pan</span>
            </span>
          </span>
        </button>
      </figure>

      <Modal
        open={zoomOpen}
        title={caption ?? 'Lecture Diagram'}
        onClose={() => setZoomOpen(false)}
        maxWidthClass="max-w-5xl"
      >
        <DiagramZoomViewer open={zoomOpen} diagramKey={diagramId}>
          {renderDiagramSvg(diagramId, `modal-${diagramId}`)}
        </DiagramZoomViewer>
      </Modal>
    </>
  );
}
