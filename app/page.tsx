"use client";

import React, { useMemo, useState } from "react";
import MagicBento from "@/components/MagicBento";
import BentoCard from "@/components/BentoCard";
import { Button } from "primereact/button";
import { SelectButton } from "primereact/selectbutton";

type PeriodKey = "monthly" | "quarterly" | "semiannual" | "annual";

const PERIOD_OPTIONS = [
  { label: "Mensual", value: "monthly" as PeriodKey },
  { label: "Trimestral", value: "quarterly" as PeriodKey },
  { label: "Semestral", value: "semiannual" as PeriodKey },
  { label: "Anual", value: "annual" as PeriodKey },
];

const DAYS_BY_PERIOD: Record<PeriodKey, number> = {
  monthly: 30,
  quarterly: 90,
  semiannual: 180,
  annual: 360,
};

const nf = new Intl.NumberFormat("es-CO");

function fmtDate(d: Date) {
  const M = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
  return `${String(d.getDate()).padStart(2,"0")} ${M[d.getMonth()]} ${d.getFullYear()}`;
}
function daysBetween(a: Date, b: Date) {
  const A = new Date(a.getFullYear(), a.getMonth(), a.getDate());
  const B = new Date(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.max(1, Math.floor((+B - +A) / 86400000) + 1);
}

/** Helpers UI */
function KPILine({
  label,
  value,
  hint,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-white/75">{label}</span>
      <span className="font-semibold">{value}</span>
      {hint && <span className="ml-2 text-[12px] text-white/50">{hint}</span>}
    </div>
  );
}
function MiniBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className="mt-2 h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
      <div
        className="h-2.5 rounded-full bg-emerald-400/80"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

/** Encabezado para cada card */
function LocalHeader({
  icon,
  title,
  subtitle,
}: {
  icon?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-3 flex items-start gap-3">
      {icon && <i className={`${icon} text-xl text-white/85`} />}
      <div className="min-w-0">
        <div className="text-base font-semibold leading-tight">{title}</div>
        {subtitle && <div className="mt-0.5 text-sm text-white/70">{subtitle}</div>}
      </div>
    </div>
  );
}

export default function Dashboard() {
  /** Período "rolling" hacia atrás desde hoy, o sea el conteo lo hace desde el día actual y se va pa atrás (así hace calculo cuchein! */
  const [period, setPeriod] = useState<PeriodKey>("monthly");
  const today = useMemo(() => new Date(), []);

  /** Rango: hoy - offset → hoy */
  const range = useMemo(() => {
    const offset = DAYS_BY_PERIOD[period];
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    start.setDate(start.getDate() - offset);
    const end = today;
    return { start, end, days: daysBetween(start, end), label: `${fmtDate(start)} — hoy` };
  }, [period, today]);

  /** Datos sintéticos dependientes del rango (placeholders) */
  const kpi = useMemo(() => {
    const d = range.days;
    const scale = (perDay: number) => Math.max(0, Math.round(perDay * d));

    // Uso/adopción
    const dailyActiveAvg = 8400;
    const activeInRange = scale(72000 / 30);

    // Trámites
    const started = scale(430);
    const completed = Math.round(started * 0.84);
    const success = (completed / Math.max(1, started)) * 100;
    const abandonStep2 = 9.5;

    // Pagos
    const paymentsProcessed = scale(250);
    const paymentsRejected = Math.round(paymentsProcessed * 0.028);

    // Notificaciones
    const notifInt = { sent: scale(400), deliv: scale(365), read: scale(240) };
    const notifPush = { sent: scale(300), deliv: scale(260), read: scale(145) };
    const notifEmail = { sent: scale(210), deliv: scale(190), read: scale(70) };

    // Contenido/soporte
    const contentUpdates = scale(5);
    const ticketsOpen = scale(1.4);
    const ticketsClosed = scale(1.9);

    return {
      dailyActiveAvg,
      activeInRange,
      started,
      completed,
      success,
      abandonStep2,
      paymentsProcessed,
      paymentsRejected,
      notifInt,
      notifPush,
      notifEmail,
      contentUpdates,
      ticketsOpen,
      ticketsClosed,
    };
  }, [range.days]);

  return (
    <main className="px-5 py-8 md:px-10">
      <header className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Dashboard de Administración
          </h1>
          <p className="text-base text-white/70">Métricas operativas, adopción y cumplimiento</p>
          <p className="mt-1 text-sm text-white/60">
            Período: <b>{PERIOD_OPTIONS.find((o) => o.value === period)?.label}</b> — {range.label}
          </p>
        </div>

        {/* Controles */}
        <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
          <SelectButton
            value={period}
            onChange={(e) => setPeriod(e.value as PeriodKey)}
            options={PERIOD_OPTIONS}
            allowEmpty={false}
            unselectable={false}
            className="p-selectbutton rounded-xl overflow-hidden"
          />
          <Button
            label="Refrescar"
            icon="pi pi-refresh"
            className="p-button-sm"
            onClick={() => {
              /* cucho aquí re-consultas la API si quiere, si no lo borra */
            }}
          />
        </div>
      </header>

      <MagicBento className="rounded-3xl border border-white/10 p-5 md:p-6 bg-slate-950/40">
        {/* Masonry responsive: 1 - 2 - 3 - 4 columnas */}
        <div className="columns-1 sm:columns-2 lg:columns-3 2xl:columns-4 gap-x-4 [column-fill:balance]">
          {/* 1) Salud del servicio (FULL WIDTH) */}
          <BentoCard
            className="mb-4 break-inside-avoid [column-span:all]"
            title=""
            subtitle=""
          >
            <LocalHeader icon="pi pi-bolt" title="Salud del servicio" subtitle="SLA y performance" />
            <div className="space-y-3 text-sm">
              <div className="rounded-xl bg-white/5 p-3">
                <div className="flex items-center justify-between">
                  <span>Disponibilidad en rango</span>
                  <span className="text-2xl font-semibold">99.7%</span>
                </div>
                <MiniBar value={99.7} />
                <div className="mt-1 text-[12px] text-white/60">Meta ≥ 99.5%</div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-[12px] text-white/70">Tiempo de carga (p95)</div>
                  <div className="text-2xl font-semibold leading-none">2.7 s</div>
                  <div className="mt-1 text-[12px] text-white/60">Objetivo &lt; 3 s</div>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-[12px] text-white/70">Incidentes abiertos</div>
                  <div className="text-2xl font-semibold leading-none">{nf.format(3)}</div>
                  <div className="mt-1 text-[12px] text-white/60">TTR medio: 1.8 h</div>
                </div>
              </div>

              <div className="rounded-xl bg-white/5 p-3">
                <div className="mb-2 text-[12px] text-white/70">
                  Errores /1.000 req & tiempos (p95) por módulo
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                  <KPILine label="Autenticación" value="1.2 err — 180 ms" />
                  <KPILine label="Trámites" value="3.1 err — 420 ms" />
                  <KPILine label="Beneficios" value="1.2 err — 180 ms" />
                  <KPILine label="Pagos" value="0.8 err — 260 ms" />
                  <KPILine label="Búsqueda" value="2.4 err — 310 ms" />
                  <KPILine label="Notificaciones" value="0.5 err — 150 ms" />
                  <KPILine label="Consultas" value="0.8 err — 210 ms" />
                  <KPILine label="Otros" value="0.5 err — 150 ms" />
                  <KPILine label="Descargas" value="1.2 err — 180 ms" />
                  <KPILine label="Perfil" value="1.2 err — 180 ms" />
                </div>
              </div>
            </div>
          </BentoCard>

          {/* 2) Uso y adopción ciudadana */}
          <BentoCard className="mb-4 break-inside-avoid" title="" subtitle="">
            <LocalHeader icon="pi pi-users" title="Uso y adopción" subtitle="Usuarios y embudos" />
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-[12px] text-white/70">Promedio activos/día</div>
                <div className="text-2xl font-semibold leading-none">{nf.format(kpi.dailyActiveAvg)}</div>
              </div>
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-[12px] text-white/70">Activos en rango</div>
                <div className="text-2xl font-semibold leading-none">{nf.format(kpi.activeInRange)}</div>
              </div>
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-[12px] text-white/70">Nuevos (rango)</div>
                <div className="text-2xl font-semibold leading-none">
                  {nf.format(Math.round(kpi.activeInRange * 0.14))}
                </div>
              </div>
            </div>
            <div className="mt-3 text-sm">
              <KPILine label="Retorno (7d / 30d)" value="41% / 58%" />
              <div className="mt-2">
                <div className="text-[12px] text-white/70">Embudo (visita → login → acción)</div>
                <div className="mt-1 grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-white/5 px-2 py-1 text-center">100% →</div>
                  <div className="rounded-lg bg-white/5 px-2 py-1 text-center">62% →</div>
                  <div className="rounded-lg bg-white/5 px-2 py-1 text-center">44%</div>
                </div>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 text-[12px]">
                <div className="rounded-lg bg-white/5 p-2 text-center">Móvil 68%</div>
                <div className="rounded-lg bg-white/5 p-2 text-center">Desktop 28%</div>
                <div className="rounded-lg bg-white/5 p-2 text-center">Tablet 4%</div>
              </div>
            </div>
          </BentoCard>

          {/* 3) Trámites y servicios */}
          <BentoCard className="mb-4 break-inside-avoid" title="" subtitle="">
            <LocalHeader icon="pi pi-briefcase" title="Trámites y Servicios" subtitle="Flujos críticos" />
            <div className="space-y-2 text-sm">
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-white/5 p-3 text-center">
                  <div className="text-[12px] text-white/70">Iniciados</div>
                  <div className="text-2xl font-semibold leading-none">{nf.format(kpi.started)}</div>
                </div>
                <div className="rounded-xl bg-white/5 p-3 text-center">
                  <div className="text-[12px] text-white/70">Completados</div>
                  <div className="text-2xl font-semibold leading-none">{nf.format(kpi.completed)}</div>
                </div>
                <div className="rounded-xl bg-white/5 p-3 text-center">
                  <div className="text-[12px] text-white/70">Éxito</div>
                  <div className="text-2xl font-semibold leading-none text-emerald-400">
                    {kpi.success.toFixed(1)}%
                  </div>
                </div>
              </div>
              <KPILine label="Tiempo promedio por trámite" value="6m 12s" />
              <KPILine label="Abandono (paso crítico)" value={`Paso 2 — ${kpi.abandonStep2}%`} />
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-[12px] text-white/70">Top por demanda</div>
                  <div>Cert. Predial • Paz & Salvo • Comparendos</div>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-[12px] text-white/70">Colas/SLAs por entidad</div>
                  <div>Hacienda 92% • Movilidad 88% • Catastro 95%</div>
                </div>
              </div>
              <KPILine
                label="Pagos proc. / rechazados"
                value={`${nf.format(kpi.paymentsProcessed)} / ${nf.format(kpi.paymentsRejected)}`}
                hint="Motivo: fondos, validación"
              />
            </div>
          </BentoCard>

          {/* 4) Beneficios y elegibilidad */}
          <BentoCard className="mb-4 break-inside-avoid" title="" subtitle="">
            <LocalHeader icon="pi pi-gift" title="Beneficios y elegibilidad" subtitle="Solicitudes y conversión" />
            <div className="space-y-2 text-sm">
              <KPILine label="Solicitudes por tipo (rango)" value="Alimentación 2.1k • Transporte 1.4k • Salud 0.9k" />
              <KPILine label="Aprobados / Pendientes" value="61% / 24%" />
              <KPILine label="Tiempo de respuesta" value="18 h" />
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-[12px] text-white/70 mb-1">Recomendaciones → clics → conversiones</div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-white/5 px-2 py-1">{nf.format(Math.round(kpi.activeInRange * 0.6))}</div>
                  <div className="rounded-lg bg-white/5 px-2 py-1">{nf.format(Math.round(kpi.activeInRange * 0.1))}</div>
                  <div className="rounded-lg bg-white/5 px-2 py-1">{nf.format(Math.round(kpi.activeInRange * 0.03))} (4.5%)</div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* 5) Búsqueda y notificaciones */}
          <BentoCard className="mb-4 break-inside-avoid" title="" subtitle="">
            <LocalHeader icon="pi pi-search" title="Búsqueda y Notificaciones" subtitle="Consultas y delivery" />
            <div className="space-y-2 text-sm">
              <KPILine label="Top consultas" value="Impuesto vehicular • Predial • Comparendos" />
              <KPILine label="Cero resultados" value="3.2%" />
              <KPILine label="CTR resultados" value="31%" />
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-[12px] text-white/70 mb-1">Notificaciones (enviadas / entregadas / leídas)</div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-white/5 px-2 py-1">Interna: {nf.format(kpi.notifInt.sent)} / {nf.format(kpi.notifInt.deliv)} / {nf.format(kpi.notifInt.read)}</div>
                  <div className="rounded-lg bg-white/5 px-2 py-1">Push: {nf.format(kpi.notifPush.sent)} / {nf.format(kpi.notifPush.deliv)} / {nf.format(kpi.notifPush.read)}</div>
                  <div className="rounded-lg bg-white/5 px-2 py-1">Email: {nf.format(kpi.notifEmail.sent)} / {nf.format(kpi.notifEmail.deliv)} / {nf.format(kpi.notifEmail.read)}</div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* 6) Accesibilidad e inclusión */}
          <BentoCard className="mb-4 break-inside-avoid lg:min-h-[260px] 2xl:min-h-[300px]" title="" subtitle="">
            <LocalHeader icon="pi pi-eye" title="Accesibilidad e inclusión" subtitle="WCAG 2.1 y usabilidad" />
            <div className="space-y-2 text-sm">
              <KPILine label="Cumplimiento WCAG 2.1" value="AA — 95%" />
              <KPILine label="Éxito de tarea (personas mayores)" value="89%" />
              <KPILine label="Tiempo en tarea" value="2m 40s" />
            </div>
          </BentoCard>

          {/* 7) Seguridad y cumplimiento */}
          <BentoCard className="mb-4 break-inside-avoid lg:min-h-[260px] 2xl:min-h-[300px]" title="" subtitle="">
            <LocalHeader icon="pi pi-shield" title="Seguridad y cumplimiento" subtitle="Autenticación y WAF" />
            <div className="space-y-2 text-sm">
              <KPILine label="Intentos de login fallidos (rango)" value={nf.format(1200 + Math.round(range.days * 4))} />
              <KPILine label="MFA habilitada" value="57%" />
              <KPILine label="Bloqueos por WAF (rango)" value={nf.format(300 + Math.round(range.days * 0.4))} />
              <KPILine label="Conexiones (últimas 24h)" value="Ciudadanos 1.8k • Admin 241" />
            </div>
          </BentoCard>

          {/* 8) Integraciones e interoperabilidad */}
          <BentoCard className="mb-4 break-inside-avoid lg:min-h-[260px] 2xl:min-h-[300px]" title="" subtitle="">
            <LocalHeader icon="pi pi-sitemap" title="Integraciones e interoperabilidad" subtitle="APIs externas" />
            <div className="space-y-2 text-sm">
              <KPILine label="Disp./latencia — DANE" value="99.8% — 250 ms" />
              <KPILine label="Disp./latencia — Hacienda" value="99.7% — 340 ms" />
              <KPILine label="Disp./latencia — Catastro" value="99.9% — 180 ms" />
              <KPILine label="Errores por integración / reintentos" value="≤ 0.6% / 2.3%" />
            </div>
          </BentoCard>

          {/* 9) Asistente virtual (NLP) */}
          <BentoCard className="mb-4 break-inside-avoid" title="" subtitle="">
            <LocalHeader icon="pi pi-comments" title="Asistente virtual (NLP)" subtitle="Eficacia y experiencia" />
            <div className="space-y-2 text-sm">
              <KPILine label="Intenciones top" value="Pagos • Agendamiento • Estado trámite" />
              <KPILine label="Resolución automática" value="64%" />
              <KPILine label="Tiempo a 1ª respuesta" value="1.2 s" />
              <KPILine label="Exactitud de respuestas" value="92%" />
            </div>
          </BentoCard>
        </div>
      </MagicBento>
    </main>
  );
}
