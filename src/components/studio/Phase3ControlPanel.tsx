import { useMemo, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  BarChart3,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  Link2,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import { SUPABASE_INTERACTIVITY_READY } from '../../data/siteConfig';
import { listReaderPieces } from '../../data/readerCatalog';
import type { ReaderPiece } from '../../data/readerTypes';
import {
  clearLocalFunnelMetrics,
  getLocalFunnelMetrics,
  type LocalFunnelMetrics,
} from '../../lib/portalAnalytics';
import {
  exportPieceToPrometheusPackage,
  validatePrometheusPackage,
} from '../../lib/prometheusBridge';
import ContentReaderModal from '../reader/ContentReaderModal';

const UTM_DESTINATIONS = [
  {
    label: 'Día 1 · La Mesa y las camisas de mi padre (/?ver=las-heridas-y-el-alcohol)',
    path: '/?ver=las-heridas-y-el-alcohol',
  },
  {
    label: 'Día 6 · El método ShowRunner (/?ver=el-metodo-showrunner)',
    path: '/?ver=el-metodo-showrunner',
  },
  {
    label: 'Día 11 · Terminator: «Ahí quería yo llegar» (/delirios?col=criticas&ver=delirio-terminator)',
    path: '/delirios?col=criticas&ver=delirio-terminator',
  },
  {
    label: 'Día 16 · Mi vida: Bruselas (/delirios?col=mi-vida&ver=delirio-bruselas)',
    path: '/delirios?col=mi-vida&ver=delirio-bruselas',
  },
  {
    label: 'Día 17 · Mi vida: El patinete (/delirios?col=mi-vida&ver=delirio-patinete)',
    path: '/delirios?col=mi-vida&ver=delirio-patinete',
  },
  {
    label: 'Día 18 · Mi vida: Los 3 favores (/delirios?col=mi-vida&ver=delirio-tres-favores)',
    path: '/delirios?col=mi-vida&ver=delirio-tres-favores',
  },
  {
    label: 'Día 21 · Las Reglas de la Noche (/novelas/las-reglas-de-la-noche?leer=1)',
    path: '/novelas/las-reglas-de-la-noche?leer=1',
  },
  {
    label: 'Día 26 · El Momento Lumière (/delirios?col=scifi&ver=el-momento-lumiere)',
    path: '/delirios?col=scifi&ver=el-momento-lumiere',
  },
  {
    label: 'Órbita Quantum Core (/delirios?col=scifi&ver=delirio-quantum-core)',
    path: '/delirios?col=scifi&ver=delirio-quantum-core',
  },
  {
    label: 'Hub Enlaces Bio (/enlaces)',
    path: '/enlaces',
  },
  {
    label: 'La Pequeña Fenicia (/universo?ver=la-pequena-fenicia)',
    path: '/universo?ver=la-pequena-fenicia',
  },
  {
    label: 'La Sota de Corazones (/novelas/la-sota-de-corazones?leer=1)',
    path: '/novelas/la-sota-de-corazones?leer=1',
  },
  {
    label: 'Siete noches en el castillo (/novelas/siete-noches-en-el-castillo?leer=1)',
    path: '/novelas/siete-noches-en-el-castillo?leer=1',
  },
  {
    label: 'La Bestia (/novelas/la-bestia?leer=1)',
    path: '/novelas/la-bestia?leer=1',
  },
];

const UTM_FORMATS = [
  'reel',
  'carrusel',
  'story',
  'bio',
  'short',
  'video',
  'booktrailer',
] as const;

const UTM_CAMPAIGNS = [
  's30-mesa',
  's30-showrunner',
  's30-terminator',
  's30-mivida',
  's30-bokenoir',
  's30-lumiere',
  's30-quantum',
] as const;

function buildUtmRelativeUrl(
  destinationPath: string,
  source: string,
  medium: string,
  campaign: string,
): string {
  const [pathname, existingQuery] = destinationPath.split('?');
  const params = new URLSearchParams(existingQuery || '');
  params.set('utm_source', source);
  params.set('utm_medium', medium);
  params.set('utm_campaign', campaign);
  return `${pathname}?${params.toString()}`;
}

export default function Phase3ControlPanel() {
  const catalogPieces = useMemo(() => listReaderPieces(), []);

  // Sección A: Embudo local
  const [metrics, setMetrics] = useState<LocalFunnelMetrics>(() => getLocalFunnelMetrics());

  const refreshMetrics = () => {
    setMetrics(getLocalFunnelMetrics());
  };

  const handleResetMetrics = () => {
    clearLocalFunnelMetrics();
    setMetrics(getLocalFunnelMetrics());
  };

  // Sección B: Generador UTM (solo Instagram y YouTube)
  const [utmDest, setUtmDest] = useState(UTM_DESTINATIONS[0].path);
  const [utmSource, setUtmSource] = useState<'instagram' | 'youtube'>('instagram');
  const [utmMedium, setUtmMedium] = useState<string>('reel');
  const [utmCampaign, setUtmCampaign] = useState<string>(UTM_CAMPAIGNS[0]);
  const [copiedUtm, setCopiedUtm] = useState(false);

  const relativeUtmUrl = buildUtmRelativeUrl(utmDest, utmSource, utmMedium, utmCampaign);
  const canonicalUtmUrl = `https://urielmonteroseijas.com${relativeUtmUrl}`;

  const handleCopyUtm = () => {
    navigator.clipboard?.writeText(canonicalUtmUrl);
    setCopiedUtm(true);
    setTimeout(() => setCopiedUtm(false), 1800);
  };

  // Sección C: Puente Prometheus Studio
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    catalogPieces[0]?.id ?? 'las-reglas-de-la-noche',
  );
  const [jsonInput, setJsonInput] = useState<string>(() => {
    const first = catalogPieces[0];
    return first ? JSON.stringify(exportPieceToPrometheusPackage(first, 1), null, 2) : '{}';
  });
  const [validationState, setValidationState] = useState<{
    status: 'idle' | 'valid' | 'invalid';
    message?: string;
    errors?: string[];
    piece?: ReaderPiece;
  }>({ status: 'idle' });
  const [previewPiece, setPreviewPiece] = useState<ReaderPiece | null>(null);

  const handleLoadTemplate = () => {
    const target = catalogPieces.find((p) => p.id === selectedTemplateId);
    if (!target) return;
    const pkg = exportPieceToPrometheusPackage(target, 1);
    setJsonInput(JSON.stringify(pkg, null, 2));
    setValidationState({
      status: 'valid',
      message: `Plantilla "${pkg.pieceId}" cargada · ${pkg.schemaVersion} · rev ${pkg.revision} · ${pkg.assets.length} activos`,
      piece: pkg.piece,
    });
  };

  const handleDownloadJson = () => {
    const target = catalogPieces.find((p) => p.id === selectedTemplateId);
    const pkg = target ? exportPieceToPrometheusPackage(target, 1) : null;
    const content = pkg ? JSON.stringify(pkg, null, 2) : jsonInput;
    const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTemplateId}.prometheus.v1.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUploadJsonFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setJsonInput(reader.result);
        setValidationState({ status: 'idle' });
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const runValidation = (): ReaderPiece | null => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonInput);
    } catch (err) {
      setValidationState({
        status: 'invalid',
        errors: [
          `JSON mal formado: ${err instanceof Error ? err.message : 'Error de sintaxis'}`,
        ],
      });
      return null;
    }

    const res = validatePrometheusPackage(parsed);
    if (!res.ok || !res.data) {
      setValidationState({
        status: 'invalid',
        errors: res.errors ?? ['Paquete inválido.'],
      });
      return null;
    }

    setValidationState({
      status: 'valid',
      message: `Contrato válido · ${res.data.schemaVersion} · rev ${res.data.revision} · ${res.data.assets.length} activos verificados`,
      piece: res.data.piece,
    });
    return res.data.piece;
  };

  const handlePreviewValidated = () => {
    const validPiece = runValidation();
    if (validPiece) {
      setPreviewPiece(validPiece);
    }
  };

  return (
    <div className="space-y-6">
      {/* =====================================================================
          SECCIÓN A: EMBUDO DEL PILOTO (MÉTRICAS PRIVADAS)
          ===================================================================== */}
      <section
        aria-label="Métricas del embudo del piloto"
        className="bg-[#0d0e12] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan">
              Analítica privada sin cookies invasivas
            </span>
            <h2 className="font-heading text-xl text-white flex items-center gap-2 mt-0.5">
              <BarChart3 size={18} className="text-gold" />
              Embudo del Piloto en este navegador
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[10px] text-zinc-400">
              Supabase nube: {SUPABASE_INTERACTIVITY_READY ? 'Activo' : 'Solo respaldo local'}
            </span>
            <button
              type="button"
              onClick={refreshMetrics}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan/40 bg-cyan/10 px-3 py-1.5 font-mono text-xs text-cyan hover:bg-cyan/20 cursor-pointer"
            >
              <RefreshCw size={13} />
              Actualizar métricas
            </button>
            <button
              type="button"
              onClick={handleResetMetrics}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-red-400/50 hover:text-red-300 cursor-pointer"
            >
              <Trash2 size={13} />
              Reiniciar local
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Visitas', value: metrics.pageViews, sub: `${metrics.totalEvents} eventos` },
            { label: 'Aperturas Reader', value: metrics.readerOpens, sub: 'reader_open' },
            {
              label: 'Lectura completa',
              value: `${metrics.completionRatePct}%`,
              sub: `${metrics.readerCompletes} completadas`,
            },
            { label: 'Clics Amazon', value: metrics.amazonClicks, sub: 'amazon_click' },
            { label: 'Clics en redes', value: metrics.socialClicks, sub: 'social_click' },
            { label: 'Vídeos vistos', value: metrics.videoPlays, sub: 'video_play' },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-white/10 bg-black/45 p-3.5 space-y-1"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {kpi.label}
              </p>
              <p className="font-heading text-2xl text-gold font-bold">{kpi.value}</p>
              <p className="font-mono text-[10px] text-zinc-500">{kpi.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Por origen UTM */}
          <div className="rounded-xl border border-white/10 bg-black/40 p-4 space-y-2.5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan">
              Desglose por origen (UTM)
            </h3>
            {metrics.bySource.length === 0 ? (
              <p className="text-xs text-zinc-500">
                Todavía no hay tráfico registrado en esta sesión.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-zinc-400">
                      <th className="py-1.5 pr-3">Origen</th>
                      <th className="py-1.5 px-2">Eventos</th>
                      <th className="py-1.5 px-2">Reader</th>
                      <th className="py-1.5 px-2">Completos</th>
                      <th className="py-1.5 pl-2">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {metrics.bySource.map((row) => (
                      <tr key={row.source} className="border-b border-white/5 text-zinc-200">
                        <td className="py-1.5 pr-3 text-gold font-semibold">{row.source}</td>
                        <td className="py-1.5 px-2">{row.events}</td>
                        <td className="py-1.5 px-2">{row.readerOpens}</td>
                        <td className="py-1.5 px-2">{row.readerCompletes}</td>
                        <td className="py-1.5 pl-2 text-cyan">{row.conversions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Por pieza */}
          <div className="rounded-xl border border-white/10 bg-black/40 p-4 space-y-2.5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan">
              Rendimiento por pieza
            </h3>
            {metrics.byPiece.length === 0 ? (
              <p className="text-xs text-zinc-500">
                Abre una novela, votación o delirio para ver métricas por pieza.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-zinc-400">
                      <th className="py-1.5 pr-3">Pieza / Encuesta</th>
                      <th className="py-1.5 px-2">Aperturas</th>
                      <th className="py-1.5 px-2">Final</th>
                      <th className="py-1.5 px-2">Amazon</th>
                    </tr>
                  </thead>
                  <tbody>
                    {metrics.byPiece.map((row) => (
                      <tr key={row.pieceId} className="border-b border-white/5 text-zinc-200">
                        <td className="py-1.5 pr-3 text-white truncate max-w-[180px]">
                          {row.pieceId}
                        </td>
                        <td className="py-1.5 px-2">{row.opens}</td>
                        <td className="py-1.5 px-2 text-gold">{row.completionRatePct}%</td>
                        <td className="py-1.5 px-2 text-cyan">{row.amazonClicks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECCIÓN B: GENERADOR DE ENLACES UTM (INSTAGRAM Y YOUTUBE)
          ===================================================================== */}
      <section
        aria-label="Generador de enlaces UTM"
        className="bg-[#0d0e12] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="border-b border-white/10 pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
            Trazabilidad Piloto 30 Días · Instagram & YouTube
          </span>
          <h2 className="font-heading text-xl text-white flex items-center gap-2 mt-0.5">
            <Link2 size={18} className="text-cyan" />
            Generador de enlaces UTM
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1 text-xs">
            <span className="font-mono uppercase text-[10px] text-zinc-400 block">Destino</span>
            <select
              aria-label="Destino del enlace UTM"
              value={utmDest}
              onChange={(e) => setUtmDest(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-xs text-white"
            >
              {UTM_DESTINATIONS.map((d) => (
                <option key={d.path} value={d.path}>
                  {d.label}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs">
            <span className="font-mono uppercase text-[10px] text-zinc-400 block">Red social</span>
            <select
              aria-label="Red social"
              value={utmSource}
              onChange={(e) => setUtmSource(e.target.value as 'instagram' | 'youtube')}
              className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-xs text-white"
            >
              <option value="instagram">Instagram (@urielmonteroseijas)</option>
              <option value="youtube">YouTube (@urielmonteroseijas)</option>
            </select>
          </label>

          <label className="space-y-1 text-xs">
            <span className="font-mono uppercase text-[10px] text-zinc-400 block">Formato</span>
            <select
              aria-label="Formato de publicación"
              value={utmMedium}
              onChange={(e) => setUtmMedium(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-xs text-white"
            >
              {UTM_FORMATS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {fmt}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs">
            <span className="font-mono uppercase text-[10px] text-zinc-400 block">Campaña</span>
            <select
              aria-label="Campaña del piloto"
              value={utmCampaign}
              onChange={(e) => setUtmCampaign(e.target.value)}
              className="w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-xs text-white"
            >
              {UTM_CAMPAIGNS.map((camp) => (
                <option key={camp} value={camp}>
                  {camp}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="rounded-xl border border-cyan/25 bg-black/55 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <code className="font-mono text-xs text-cyan break-all">{canonicalUtmUrl}</code>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyUtm}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-3.5 py-2 text-xs font-bold text-black hover:brightness-110 cursor-pointer"
            >
              {copiedUtm ? <Check size={13} /> : <Copy size={13} />}
              {copiedUtm ? 'Copiado' : 'Copiar enlace UTM'}
            </button>
            <a
              href={relativeUtmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 font-mono text-xs text-zinc-200 hover:border-cyan hover:text-cyan"
            >
              Probar en pestaña <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECCIÓN C: PUENTE PROMETHEUS STUDIO (prometheus.reader.v1)
          ===================================================================== */}
      <section
        aria-label="Puente Prometheus Studio"
        className="bg-[#0d0e12] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan">
              Contrato editorial · prometheus.reader.v1
            </span>
            <h2 className="font-heading text-xl text-white flex items-center gap-2 mt-0.5">
              <FileCode2 size={18} className="text-gold" />
              Puente de exportación y validación con Prometheus Studio
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Plantilla de pieza del catálogo"
              value={selectedTemplateId}
              onChange={(e) => setSelectedTemplateId(e.target.value)}
              className="rounded-lg border border-white/15 bg-black/60 px-3 py-1.5 text-xs text-white"
            >
              {catalogPieces.map((piece) => (
                <option key={piece.id} value={piece.id}>
                  {piece.id} ({piece.mode})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleLoadTemplate}
              className="rounded-lg border border-cyan/40 bg-cyan/10 px-3 py-1.5 font-mono text-xs text-cyan hover:bg-cyan/20 cursor-pointer"
            >
              Cargar plantilla JSON
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-gold hover:text-gold cursor-pointer"
            >
              <Download size={13} />
              Descargar JSON
            </button>
            <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-cyan hover:text-cyan cursor-pointer">
              <Upload size={13} />
              Importar .json
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleUploadJsonFile}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <textarea
          aria-label="Paquete JSON Prometheus Studio"
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          rows={12}
          spellCheck={false}
          className="w-full rounded-xl border border-white/15 bg-black/75 p-4 font-mono text-xs text-zinc-200 leading-relaxed focus:border-cyan focus:outline-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={runValidation}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 cursor-pointer"
            >
              <CheckCircle2 size={15} />
              Validar contrato
            </button>
            <button
              type="button"
              onClick={handlePreviewValidated}
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110 cursor-pointer"
            >
              <Eye size={15} />
              Previsualizar en ContentReaderModal
            </button>
          </div>

          <p className="font-mono text-[11px] text-zinc-500">
            Rechaza rutas locales (C:\, file://, ../) y piezas sin bloque válido antes de publicar.
          </p>
        </div>

        {validationState.status === 'valid' && validationState.message && (
          <div
            role="status"
            className="rounded-xl border border-cyan/40 bg-cyan/10 p-3.5 text-xs text-cyan flex items-center gap-2"
          >
            <CheckCircle2 size={16} className="shrink-0" />
            <span>{validationState.message}</span>
          </div>
        )}

        {validationState.status === 'invalid' && validationState.errors && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/45 bg-red-500/10 p-3.5 text-xs text-red-200 space-y-1.5"
          >
            <div className="flex items-center gap-2 font-semibold text-red-300">
              <AlertCircle size={15} />
              <span>Paquete rechazado por validación Prometheus:</span>
            </div>
            <ul className="list-disc pl-5 space-y-1">
              {validationState.errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <ContentReaderModal
        piece={previewPiece}
        onClose={() => setPreviewPiece(null)}
      />
    </div>
  );
}
