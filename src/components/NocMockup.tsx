import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity,
  Terminal,
  Server,
  Globe,
  Radio,
  Search,
  CheckCircle2,
  Copy,
  Check,
  Play,
  ArrowRight,
  ShieldCheck,
  Zap,
  RefreshCw,
  Sliders,
  Send,
  Layers,
} from 'lucide-react';
import { SignalPulseIcon } from './Icons';

interface NetworkNodeItem {
  id: string;
  name: string;
  region: 'Norte' | 'Riviera Maya' | 'Zona Maya' | 'Sur';
  municipio: string;
  type: 'PoP Core' | 'PoP' | 'NAP' | 'Data Center';
  latency: number; // in ms
  capacity: string;
  services: string[];
  status: 'Operacional' | 'Mantenimiento';
  bgpPeers: number;
}

const NOC_NODES: NetworkNodeItem[] = [
  {
    id: 'cancun-core',
    name: 'Cancún PoP Core',
    region: 'Norte',
    municipio: 'Benito Juárez, Quintana Roo',
    type: 'PoP Core',
    latency: 1.2,
    capacity: '100 Gbps Redundante',
    services: ['IP Transit', 'Transporte 100G', 'Internet Dedicado', 'BGP Peering'],
    status: 'Operacional',
    bgpPeers: 14,
  },
  {
    id: 'dc-zaragoza',
    name: 'Data Center Ignacio Zaragoza',
    region: 'Norte',
    municipio: 'Lázaro Cárdenas, Quintana Roo',
    type: 'Data Center',
    latency: 1.9,
    capacity: '100 Gbps Core Ring',
    services: ['Backbone Core', 'Cross-Connect', 'Hosting Carrier'],
    status: 'Operacional',
    bgpPeers: 18,
  },
  {
    id: 'playa-carmen',
    name: 'Playa del Carmen',
    region: 'Riviera Maya',
    municipio: 'Solidaridad, Quintana Roo',
    type: 'PoP',
    latency: 2.8,
    capacity: '40 Gbps Anillo Riviera',
    services: ['Internet Dedicado', 'Transporte L2/L3', 'MPLS'],
    status: 'Operacional',
    bgpPeers: 12,
  },
  {
    id: 'tulum-pop',
    name: 'Tulum PoP',
    region: 'Riviera Maya',
    municipio: 'Tulum, Quintana Roo',
    type: 'PoP',
    latency: 3.5,
    capacity: '10 Gbps Enlace La Ideal',
    services: ['Transporte 10 Gbps', 'Internet Dedicado', 'Fibra Óptica'],
    status: 'Operacional',
    bgpPeers: 8,
  },
  {
    id: 'chetumal-pop',
    name: 'Chetumal PoP',
    region: 'Sur',
    municipio: 'Othón P. Blanco, Quintana Roo',
    type: 'PoP',
    latency: 5.4,
    capacity: '40 Gbps Anillo Sur',
    services: ['IP Transit', 'Internet Dedicado', 'Soporte Fronterizo'],
    status: 'Operacional',
    bgpPeers: 10,
  },
  {
    id: 'cozumel-pop',
    name: 'Cozumel Insular',
    region: 'Riviera Maya',
    municipio: 'Cozumel, Quintana Roo',
    type: 'PoP',
    latency: 3.1,
    capacity: '10 Gbps Fibra Submarina',
    services: ['Internet Dedicado', 'Transporte Submarino'],
    status: 'Operacional',
    bgpPeers: 6,
  },
  {
    id: 'bacalar-nap',
    name: 'Bacalar NAP',
    region: 'Sur',
    municipio: 'Bacalar, Quintana Roo',
    type: 'NAP',
    latency: 4.9,
    capacity: '10 Gbps NAP Agregación',
    services: ['Transporte', 'Distribución Local ISP', 'Última Milla'],
    status: 'Operacional',
    bgpPeers: 6,
  },
  {
    id: 'carrillo-puerto',
    name: 'Felipe Carrillo Puerto',
    region: 'Zona Maya',
    municipio: 'Felipe Carrillo Puerto, Quintana Roo',
    type: 'NAP',
    latency: 4.2,
    capacity: '10 Gbps NAP Central',
    services: ['Transporte', 'Conectividad Rural', 'Fibra Dedicada'],
    status: 'Operacional',
    bgpPeers: 5,
  },
  {
    id: 'la-ideal',
    name: 'La Ideal NAP',
    region: 'Zona Maya',
    municipio: 'Lázaro Cárdenas, Quintana Roo',
    type: 'NAP',
    latency: 2.4,
    capacity: '10 Gbps Troncal',
    services: ['Transporte 10 Gbps', 'Interconexión Regional'],
    status: 'Operacional',
    bgpPeers: 7,
  },
  {
    id: 'puerto-morelos',
    name: 'Puerto Morelos',
    region: 'Norte',
    municipio: 'Puerto Morelos, Quintana Roo',
    type: 'PoP',
    latency: 1.8,
    capacity: '20 Gbps',
    services: ['Internet Dedicado', 'Fibra Óptica'],
    status: 'Operacional',
    bgpPeers: 8,
  },
];

export const NocMockup: React.FC = () => {
  // Navigation between the two main tools: NOC Live Monitor & Looking Glass Tool
  const [activeTab, setActiveTab] = useState<'noc' | 'looking-glass'>('noc');

  // NOC state
  const [selectedNodeId, setSelectedNodeId] = useState<string>('cancun-core');
  const [regionFilter, setRegionFilter] = useState<string>('Todas');
  const [searchFilter, setSearchFilter] = useState('');

  // Looking Glass state
  const [lgOrigin, setLgOrigin] = useState<string>('cancun-core');
  const [lgCommand, setLgCommand] = useState<'ping' | 'traceroute' | 'bgp'>('ping');
  const [lgTarget, setLgTarget] = useState('8.8.8.8');
  const [lgRunning, setLgRunning] = useState(false);
  const [lgResult, setLgResult] = useState<{
    avgLatency: string;
    loss: string;
    hops: number;
    lines: string[];
    rpki: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedNode =
    NOC_NODES.find((n) => n.id === selectedNodeId) || NOC_NODES[0];

  const filteredNodes = NOC_NODES.filter((n) => {
    const matchRegion = regionFilter === 'Todas' || n.region === regionFilter;
    const matchSearch =
      n.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      n.municipio.toLowerCase().includes(searchFilter.toLowerCase()) ||
      n.type.toLowerCase().includes(searchFilter.toLowerCase());
    return matchRegion && matchSearch;
  });

  const presetTargets = [
    { label: 'Google DNS', ip: '8.8.8.8' },
    { label: 'Cloudflare', ip: '1.1.1.1' },
    { label: 'IXP México', ip: '200.23.12.1' },
    { label: 'INTERSHOCK Core', ip: '187.189.1.1' },
  ];

  const runLookingGlassTest = (
    cmd = lgCommand,
    target = lgTarget,
    originId = lgOrigin
  ) => {
    setLgRunning(true);
    setLgResult(null);

    const originNode = NOC_NODES.find((n) => n.id === originId) || NOC_NODES[0];

    setTimeout(() => {
      const baseLat = originNode.latency;
      if (cmd === 'ping') {
        const ping1 = (baseLat + 0.05).toFixed(2);
        const ping2 = (baseLat - 0.03).toFixed(2);
        const ping3 = (baseLat + 0.02).toFixed(2);
        const ping4 = baseLat.toFixed(2);
        setLgResult({
          avgLatency: `${baseLat.toFixed(2)} ms`,
          loss: '0.0%',
          hops: 3,
          rpki: 'Válido / RPKI Firmado',
          lines: [
            `intershock-noc@${originNode.id}:~$ ping -c 4 -i 0.2 ${target}`,
            `PING ${target} (${target}): 56 data bytes`,
            `64 bytes from ${target}: icmp_seq=1 ttl=118 time=${ping1} ms`,
            `64 bytes from ${target}: icmp_seq=2 ttl=118 time=${ping2} ms`,
            `64 bytes from ${target}: icmp_seq=3 ttl=118 time=${ping3} ms`,
            `64 bytes from ${target}: icmp_seq=4 ttl=118 time=${ping4} ms`,
            `--- ${target} ping statistics ---`,
            `4 packets transmitted, 4 packets received, 0.0% packet loss`,
            `round-trip min/avg/max = ${ping2}/${baseLat.toFixed(2)}/${ping1} ms`,
            `✓ Conectividad bidireccional óptima confirmada a través del Backbone INTERSHOCK`,
          ],
        });
      } else if (cmd === 'traceroute') {
        setLgResult({
          avgLatency: `${baseLat.toFixed(2)} ms`,
          loss: '0.0%',
          hops: 4,
          rpki: 'Ruta Óptima',
          lines: [
            `intershock-noc@${originNode.id}:~$ traceroute -q 1 -w 1 ${target}`,
            `traceroute to ${target} (${target}), 30 hops max, 60 byte packets`,
            ` 1  core-gw.${originNode.id}.intershock.net (187.189.0.1)  0.72 ms`,
            ` 2  bb-cancun-ring01.intershocknetworks.net (187.189.0.10)  ${(baseLat * 0.6).toFixed(2)} ms`,
            ` 3  ixp-caribe.mexico.net (200.23.4.1)  ${(baseLat * 0.85).toFixed(2)} ms`,
            ` 4  target-host.${target} (${target})  ${baseLat.toFixed(2)} ms [Destino alcanzado]`,
            `✓ Ruta de fibra directa sin atenuación · AS27653 (INTERSHOCK) -> Tier-1 Transit`,
          ],
        });
      } else {
        setLgResult({
          avgLatency: `${baseLat.toFixed(2)} ms`,
          loss: '0.0%',
          hops: 2,
          rpki: 'ROA Válido (AS27653)',
          lines: [
            `intershock-noc@${originNode.id}:~$ show ip bgp ${target}/32`,
            `BGP routing table entry for ${target}/32`,
            `Paths: (2 available, best #1, table default)`,
            `  Advertised to non-client peers: Tier-1-Transit IXP-Caribe`,
            `  Path #1 (Best): AS27653 (INTERSHOCK Core) via 187.189.0.1`,
            `    Origin IGP, metric 0, localpref 100, valid, internal`,
            `    Community: 27653:1001 (Quintana Roo Core) 27653:2000 (Low-Latency)`,
            `  Path #2: AS13335 (Cloudflare Peering) via 187.189.0.2`,
            `    Origin IGP, metric 10, localpref 90, valid, backup`,
            `✓ Prefijo verificado con RPKI · Tránsito sin secuestro de rutas BGP`,
          ],
        });
      }
      setLgRunning(false);
    }, 700);
  };

  const copyToClipboard = () => {
    if (!lgResult) return;
    navigator.clipboard.writeText(lgResult.lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="noc" className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
      {/* Outer Mockup Container */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0e1014]/95 backdrop-blur-2xl shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85)]"
      >
        {/* macOS Title Bar */}
        <div className="h-11 bg-black/60 border-b border-white/10 px-4 flex items-center justify-between select-none">
          {/* Traffic lights */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block opacity-90" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block opacity-90" />
            <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block opacity-90" />
          </div>

          {/* Central Mode Switcher (Intuitive Segmented Switch) */}
          <div className="flex items-center p-0.5 bg-white/5 border border-white/10 rounded-lg">
            <button
              onClick={() => setActiveTab('noc')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'noc'
                  ? 'bg-white text-black shadow-sm font-semibold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Monitor NOC en Vivo</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('looking-glass');
                if (!lgResult) runLookingGlassTest();
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'looking-glass'
                  ? 'bg-white text-black shadow-sm font-semibold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Herramienta Looking Glass</span>
            </button>
          </div>

          {/* Live System Metric */}
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>18/18 NODOS 99.99%</span>
          </div>
        </div>

        {/* Dynamic Content Body */}
        {activeTab === 'noc' ? (
          /* ========================================================================= */
          /* TAB 1: INTUITIVE NOC LIVE MONITOR                                         */
          /* ========================================================================= */
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[520px]">
            {/* Left Column: Filter & Node list (col-span-5) */}
            <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-white/10 flex flex-col bg-black/20">
              {/* Filter and Search header */}
              <div className="p-3.5 border-b border-white/10 space-y-2.5 bg-white/[0.01]">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    placeholder="Buscar nodo, PoP o municipio..."
                    className="w-full bg-black/60 border border-white/10 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
                  />
                </div>

                {/* Region Chips */}
                <div className="flex flex-wrap gap-1">
                  {['Todas', 'Norte', 'Riviera Maya', 'Zona Maya', 'Sur'].map((r) => (
                    <button
                      key={r}
                      onClick={() => setRegionFilter(r)}
                      className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                        regionFilter === r
                          ? 'bg-white text-black font-semibold'
                          : 'bg-white/5 text-white/60 hover:text-white'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Node List Scrollable */}
              <div className="flex-1 overflow-y-auto divide-y divide-white/5 max-h-[440px]">
                {filteredNodes.map((node) => {
                  const isSelected = node.id === selectedNodeId;
                  return (
                    <div
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`p-3.5 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-white/10 border-l-2 border-[#00d2ff]'
                          : 'hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                          <span
                            className={`text-xs font-semibold ${
                              isSelected ? 'text-white' : 'text-white/90'
                            }`}
                          >
                            {node.name}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-[#00d2ff]">
                          {node.latency} ms
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-1 text-[11px] text-white/50">
                        <span>{node.municipio}</span>
                        <span className="font-mono text-[10px] px-1.5 py-0.2 rounded bg-white/5 text-white/60">
                          {node.type}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Node Diagnostics & Direct Test Action (col-span-7) */}
            <div className="md:col-span-7 p-6 flex flex-col justify-between bg-black/10">
              <div className="space-y-6">
                {/* Node Main Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-semibold text-white tracking-tight">
                        {selectedNode.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        {selectedNode.status}
                      </span>
                    </div>
                    <p className="text-xs text-white/50 mt-1">
                      {selectedNode.municipio} · Región {selectedNode.region}
                    </p>
                  </div>

                  {/* Switch to Looking Glass with this node */}
                  <button
                    onClick={() => {
                      setLgOrigin(selectedNode.id);
                      setActiveTab('looking-glass');
                      runLookingGlassTest(lgCommand, lgTarget, selectedNode.id);
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-all cursor-pointer shadow-sm"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Test en Looking Glass</span>
                  </button>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="liquid-glass rounded-xl p-3.5 border border-white/10">
                    <span className="text-[11px] text-white/40 block">Latencia Core RTT</span>
                    <span className="text-lg font-bold text-emerald-400 font-mono mt-0.5 block">
                      {selectedNode.latency} ms
                    </span>
                    <span className="text-[10px] text-white/40">Sin pérdida de paquetes</span>
                  </div>

                  <div className="liquid-glass rounded-xl p-3.5 border border-white/10">
                    <span className="text-[11px] text-white/40 block">Capacidad de Enlace</span>
                    <span className="text-lg font-bold text-white font-mono mt-0.5 block truncate">
                      {selectedNode.capacity.split(' ')[0]} {selectedNode.capacity.split(' ')[1]}
                    </span>
                    <span className="text-[10px] text-white/40">Redundancia troncal</span>
                  </div>

                  <div className="liquid-glass rounded-xl p-3.5 border border-white/10">
                    <span className="text-[11px] text-white/40 block">BGP Peers Activos</span>
                    <span className="text-lg font-bold text-[#00d2ff] font-mono mt-0.5 block">
                      {selectedNode.bgpPeers} Pares
                    </span>
                    <span className="text-[10px] text-white/40">RPKI Validado</span>
                  </div>
                </div>

                {/* Diagnostic summary */}
                <div className="liquid-glass rounded-xl p-4 border border-white/10 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Diagnóstico de Telemetría NOC 24/7</span>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">
                    El nodo {selectedNode.name} reporta atenuación óptica nominal en todas las fibras de entrada y salida. Conexión continua con el centro de datos principal y latencia optimizada para entrega de tráfico IP Transit y última milla.
                  </p>
                </div>

                {/* Services Available */}
                <div>
                  <div className="text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-2">
                    Servicios habilitados en este punto
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedNode.services.map((svc) => (
                      <span
                        key={svc}
                        className="px-2.5 py-1 rounded-lg border border-white/10 bg-white/5 text-white/80 text-xs"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Strip at bottom */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-white/40 font-mono">
                  AS27653 · Monitoreo continuo 24/7/365
                </span>
                <a
                  href={`https://wa.me/529984755579?text=Hola,%20solicito%20factibilidad%20para%20el%20nodo%20${encodeURIComponent(
                    selectedNode.name
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white hover:text-[#00d2ff] transition-colors flex items-center gap-1 font-semibold"
                >
                  <span>Solicitar factibilidad en {selectedNode.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================================= */
          /* TAB 2: ULTRA-INTUITIVE LOOKING GLASS TOOL                                  */
          /* ========================================================================= */
          <div className="p-6 space-y-6 min-h-[520px] bg-black/25">
            {/* Step-by-step intuitive controls */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 1. Origin Node Selector */}
              <div className="space-y-1.5">
                <label className="text-[11px] uppercase font-semibold tracking-wider text-white/60 block">
                  1. Nodo de Origen
                </label>
                <select
                  value={lgOrigin}
                  onChange={(e) => setLgOrigin(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-white/30 cursor-pointer"
                >
                  {NOC_NODES.map((n) => (
                    <option key={n.id} value={n.id} className="bg-black text-white">
                      {n.name} ({n.capacity})
                    </option>
                  ))}
                </select>
                <span className="text-[10px] text-white/40 block">
                  Punto de partida del paquete
                </span>
              </div>

              {/* 2. Command Selector */}
              <div className="space-y-1.5">
                <label className="text-[11px] uppercase font-semibold tracking-wider text-white/60 block">
                  2. Tipo de Prueba
                </label>
                <div className="grid grid-cols-3 gap-1 p-0.5 bg-black/60 border border-white/15 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setLgCommand('ping')}
                    className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      lgCommand === 'ping'
                        ? 'bg-white text-black'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    Ping
                  </button>
                  <button
                    type="button"
                    onClick={() => setLgCommand('traceroute')}
                    className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      lgCommand === 'traceroute'
                        ? 'bg-white text-black'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    Traceroute
                  </button>
                  <button
                    type="button"
                    onClick={() => setLgCommand('bgp')}
                    className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      lgCommand === 'bgp'
                        ? 'bg-white text-black'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    BGP
                  </button>
                </div>
                <span className="text-[10px] text-white/40 block">
                  {lgCommand === 'ping'
                    ? 'Latencia RTT y pérdida de paquetes'
                    : lgCommand === 'traceroute'
                    ? 'Saltos y trayecto de fibra óptica'
                    : 'Tabla de rutas y Autonomous System'}
                </span>
              </div>

              {/* 3. Destination Target */}
              <div className="space-y-1.5">
                <label className="text-[11px] uppercase font-semibold tracking-wider text-white/60 block">
                  3. Destino (IP o Dominio)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={lgTarget}
                    onChange={(e) => setLgTarget(e.target.value)}
                    placeholder="8.8.8.8"
                    className="flex-1 bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-white/30"
                  />
                  <button
                    onClick={() => runLookingGlassTest(lgCommand, lgTarget, lgOrigin)}
                    disabled={lgRunning}
                    className="px-4 py-2 rounded-xl bg-white text-black font-semibold text-xs hover:bg-white/90 disabled:opacity-50 transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Play className={`w-3.5 h-3.5 ${lgRunning ? 'animate-spin' : ''}`} />
                    <span>{lgRunning ? 'Probando...' : 'Ejecutar'}</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {presetTargets.map((p) => (
                    <button
                      key={p.ip}
                      type="button"
                      onClick={() => {
                        setLgTarget(p.ip);
                        runLookingGlassTest(lgCommand, p.ip, lgOrigin);
                      }}
                      className="text-[10px] px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar if executed */}
            {lgResult && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="text-[10px] text-white/40 block">Latencia Promedio</span>
                  <span className="text-base font-bold text-emerald-400 font-mono">
                    {lgResult.avgLatency}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="text-[10px] text-white/40 block">Pérdida de Paquetes</span>
                  <span className="text-base font-bold text-white font-mono">
                    {lgResult.loss}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="text-[10px] text-white/40 block">Saltos Recorridos</span>
                  <span className="text-base font-bold text-[#00d2ff] font-mono">
                    {lgResult.hops} Saltos
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="text-[10px] text-white/40 block">Seguridad RPKI</span>
                  <span className="text-xs font-semibold text-white truncate block">
                    {lgResult.rpki}
                  </span>
                </div>
              </div>
            )}

            {/* Terminal Screen */}
            <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black/80 font-mono text-xs">
              {/* Terminal header */}
              <div className="px-4 py-2 bg-white/5 border-b border-white/10 flex items-center justify-between text-[11px] text-white/50">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#00d2ff]" />
                  <span>
                    Consola de Diagnóstico · lg.intershocknetworks.net ({lgOrigin})
                  </span>
                </div>
                {lgResult && (
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-1 text-white/60 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copiado' : 'Copiar Salida'}</span>
                  </button>
                )}
              </div>

              {/* Terminal Output */}
              <div className="p-4 space-y-1 text-[#A4F4FD] min-h-[200px] overflow-x-auto">
                {lgRunning ? (
                  <div className="flex items-center gap-2 text-white/60 py-8 justify-center">
                    <RefreshCw className="w-4 h-4 animate-spin text-[#00d2ff]" />
                    <span>
                      Enviando sondas ICMP/BGP desde {lgOrigin} hacia {lgTarget}...
                    </span>
                  </div>
                ) : lgResult ? (
                  lgResult.lines.map((line, idx) => (
                    <div
                      key={idx}
                      className={
                        line.startsWith('intershock')
                          ? 'text-white font-semibold'
                          : line.startsWith('✓')
                          ? 'text-emerald-400 font-semibold'
                          : 'text-white/80'
                      }
                    >
                      {line}
                    </div>
                  ))
                ) : (
                  <div className="text-center text-white/40 py-12">
                    Selecciona un nodo de origen, el tipo de consulta y presiona "Ejecutar" para comprobar la conectividad de la red.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
};
