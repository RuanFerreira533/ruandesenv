import Image from "next/image";
import type { CSSProperties } from "react";
import { content } from "@/content";
import { Iphone } from "./ui/iphone";

type Preview = (typeof content.services)[number]["preview"];

// "Tela" de cada serviço: moldura de navegador com o endereço real do projeto.
// Painel e estoque exigem login, então são miniaturas desenhadas com os módulos reais do sistema
// e números de exemplo (avisado na barra).
export default function ServicePreview({ preview }: { preview: Preview }) {
  if (preview.kind === "live" && preview.url) return <LivePhone url={preview.url} address={preview.address} />;
  const example = preview.kind === "panel" || preview.kind === "stock";
  return (
    <figure className="overflow-hidden rounded-md border border-paper/15 bg-ink shadow-[0_30px_80px_-30px_rgb(227_38_27/0.35)]">
      <div className="flex items-center gap-3 border-b border-paper/10 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-paper/15" />
          <span className="size-2.5 rounded-full bg-paper/15" />
          <span className="size-2.5 rounded-full bg-signal/70" />
        </span>
        <span className="flex-1 truncate rounded bg-paper/5 px-3 py-1 text-xs text-paper/55">{preview.address}</span>
        {example && <span className="shrink-0 text-xs text-paper/40">Dados de exemplo</span>}
      </div>
      <div className={`relative ${example ? "aspect-[4/5] sm:aspect-[16/10]" : "aspect-[16/10]"}`}>
        {preview.kind === "sites" && <Sites />}
        {"src" in preview && preview.src && (
          <Image
            src={preview.src}
            alt={`Tela de ${preview.address}`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            quality={90}
            className="object-cover object-top"
          />
        )}
        {preview.kind === "panel" && <PanelMock />}
        {preview.kind === "stock" && <StockMock />}
      </div>
    </figure>
  );
}

// O site de verdade rodando dentro de um celular, com as animações dele ao vivo (dá para tocar).
// O iframe abre em 390 × 840 (largura de celular) e é reduzido a 2/3 para caber na tela de 260 × 560.
function LivePhone({ url, address }: { url: string; address: string }) {
  return (
    <div className="flex justify-center rounded-md border border-paper/10 bg-[radial-gradient(55%_60%_at_50%_55%,rgb(227_38_27/0.22),transparent)] px-4 py-10">
      <Iphone>
        <iframe
          src={url}
          title={`Site ${address} funcionando`}
          loading="lazy"
          className="absolute left-0 top-0 h-[840px] w-[390px] origin-top-left scale-[0.6667] border-0"
        />
      </Iphone>
    </div>
  );
}

// Os três sites no ar, em leque. O do meio fica na frente: Thomás Barbosa é o principal.
function Sites() {
  const shots = ["mauro-junior-tattoo", "thomasbarbosa", "charme-barbershop"].map((n) => `/projetos/${n}.webp`);
  return (
    <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_100%,rgb(227_38_27/0.25),transparent)]">
      {shots.map((src, i) => (
        <div
          key={src}
          className="absolute top-[12%] aspect-[16/10] w-[58%] overflow-hidden rounded border border-paper/15 shadow-2xl"
          style={{ left: `${4 + i * 19}%`, rotate: `${(i - 1) * 4}deg`, zIndex: i === 1 ? 2 : 1 }}
        >
          <Image src={src} alt="" fill sizes="30vw" className="object-cover object-top" />
        </div>
      ))}
    </div>
  );
}

// Miniaturas genéricas (servem para qualquer negócio) com animações que tocam a cada troca de serviço
// (classes anim-* no globals.css; o componente é montado de novo a cada troca). Números de exemplo.
const d = (n: number) => ({ "--i": n }) as CSSProperties;

const modules = ["Visão geral", "Agenda", "Clientes", "Vendas", "Estoque", "Relatórios"];

function PanelMock() {
  // Faturamento dos últimos dias (área + linha), em coordenadas 0..100.
  const pts = [62, 58, 64, 52, 55, 44, 48, 38, 41, 30, 33, 22, 26, 14];
  const line = pts.map((y, n) => `${(n / (pts.length - 1)) * 100},${y}`).join(" L");
  const channels = [
    { label: "Site", value: 48, color: "var(--color-signal)" },
    { label: "WhatsApp", value: 32, color: "rgb(243 238 232 / 0.75)" },
    { label: "Balcão", value: 20, color: "rgb(243 238 232 / 0.25)" },
  ];
  let offset = 0;
  return (
    <div className="absolute inset-0 flex text-[10px] sm:text-xs" aria-hidden>
      <div className="hidden w-[24%] flex-col gap-1 border-r border-paper/10 p-3 sm:flex">
        <span className="narrow mb-2 flex items-center gap-2 text-sm uppercase">
          <span className="size-2.5 bg-signal" /> Painel
        </span>
        {modules.map((m, n) => (
          <span key={m} className={`rounded px-2 py-1.5 ${n === 0 ? "bg-signal/15 text-signal" : "text-paper/50"}`}>
            {m}
          </span>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-2.5 sm:gap-3 sm:p-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            ["Faturamento", "R$ 18.450", "+12%"],
            ["Pedidos", "326", "+8%"],
            ["Novos clientes", "41", "+23%"],
          ].map(([k, v, up], n) => (
            <div key={k} className="anim-rise rounded-md border border-paper/10 bg-paper/[0.03] p-2 sm:p-2.5" style={d(n)}>
              <p className="text-paper/45">{k}</p>
              <p className="narrow mt-0.5 text-base sm:text-2xl">{v}</p>
              <span className="mt-1 inline-block rounded bg-signal/15 px-1.5 text-signal">{up}</span>
            </div>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[1.7fr_1fr] gap-2 sm:gap-3">
          <div className="flex min-h-0 flex-col rounded-md border border-paper/10 bg-paper/[0.03] p-2 sm:p-3">
            <div className="flex items-center justify-between">
              <span className="text-paper/55">Faturamento, últimos 14 dias</span>
              <span className="flex items-center gap-1.5 text-paper/55">
                <span className="anim-pulse size-1.5 rounded-full bg-signal" /> ao vivo
              </span>
            </div>
            <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="mt-2 min-h-0 w-full flex-1 overflow-visible">
              <defs>
                <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="rgb(227 38 27)" stopOpacity="0.45" />
                  <stop offset="1" stopColor="rgb(227 38 27)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20, 40, 60].map((y) => (
                <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="rgb(243 238 232 / 0.08)" strokeWidth="0.4" />
              ))}
              <path d={`M${line} L100,70 L0,70 Z`} fill="url(#area)" className="anim-fade" />
              <path
                d={`M${line}`}
                fill="none"
                stroke="rgb(227 38 27)"
                strokeWidth="1.4"
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="0"
                className="anim-draw"
              />
            </svg>
          </div>

          <div className="flex min-h-0 flex-col rounded-md border border-paper/10 bg-paper/[0.03] p-2 sm:p-3">
            <span className="text-paper/55">Vendas por canal</span>
            <div className="relative mx-auto my-2 aspect-square w-[62%]">
              <svg viewBox="0 0 42 42" className="-rotate-90">
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="rgb(243 238 232 / 0.06)" strokeWidth="5" />
                {channels.map((c, n) => {
                  const dash = `${c.value} ${100 - c.value}`;
                  const el = (
                    <circle
                      key={c.label}
                      cx="21"
                      cy="21"
                      r="15.9"
                      fill="none"
                      stroke={c.color}
                      strokeWidth="5"
                      pathLength={100}
                      strokeDasharray={dash}
                      strokeDashoffset={-offset}
                      className="anim-donut"
                      style={d(n)}
                    />
                  );
                  offset += c.value;
                  return el;
                })}
              </svg>
              <span className="narrow absolute inset-0 grid place-items-center text-sm sm:text-lg">326</span>
            </div>
            <ul className="space-y-1">
              {channels.map((c) => (
                <li key={c.label} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-paper/60">
                    <span className="size-2 rounded-full" style={{ background: c.color }} />
                    {c.label}
                  </span>
                  <span>{c.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex h-[18%] items-end gap-1.5 rounded-md border border-paper/10 bg-paper/[0.03] p-2.5 sm:h-[22%]">
          <span className="mr-2 self-start text-paper/55">Semana</span>
          {[40, 55, 48, 70, 62, 85, 74].map((h, n) => (
            <span key={n} className="anim-grow-y flex-1 rounded-t bg-signal/80" style={{ height: `${h}%`, ...d(n) }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StockMock() {
  const rows = [
    { name: "Camiseta básica", level: 82, status: "ok" },
    { name: "Fone bluetooth", level: 54, status: "ok" },
    { name: "Garrafa térmica", level: 18, status: "baixo" },
    { name: "Mochila urbana", level: 0, status: "zerado" },
    { name: "Carregador USB-C", level: 66, status: "ok" },
    { name: "Caderno A5", level: 73, status: "ok" },
    { name: "Luminária LED", level: 24, status: "baixo" },
    { name: "Capinha de celular", level: 91, status: "ok" },
  ];
  const chip = {
    ok: "bg-paper/10 text-paper/70",
    baixo: "bg-signal/15 text-signal",
    zerado: "bg-signal text-paper",
  } as const;
  const label = { ok: "OK", baixo: "Baixo", zerado: "Sem estoque" } as const;
  const flow = [
    [60, 42],
    [48, 55],
    [72, 50],
    [55, 66],
    [80, 58],
    [66, 74],
  ];
  return (
    <div className="absolute inset-0 flex flex-col gap-2 p-2.5 text-[10px] sm:gap-3 sm:p-4 sm:text-xs" aria-hidden>
      <div className="flex items-center gap-2">
        <span className="narrow flex-1 text-sm uppercase sm:text-lg">Estoque</span>
        <span className="hidden rounded-full border border-paper/15 px-3 py-1 text-paper/45 sm:inline">Buscar produto</span>
        <span className="rounded bg-signal px-2 py-1">Nova entrada</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          ["Itens em estoque", "1.248", ""],
          ["Abaixo do mínimo", "6", "text-signal"],
          ["Giro do mês", "32%", ""],
        ].map(([k, v, tone], n) => (
          <div key={k} className="anim-rise rounded-md border border-paper/10 bg-paper/[0.03] p-2 sm:p-2.5" style={d(n)}>
            <p className="text-paper/45">{k}</p>
            <p className={`narrow mt-0.5 text-base sm:text-2xl ${tone}`}>{v}</p>
          </div>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 gap-2 sm:grid-cols-[1.6fr_1fr] sm:gap-3">
        <div className="min-h-0 overflow-clip rounded-md border border-paper/10 bg-paper/[0.03] p-2 sm:p-3">
          {rows.map((r, n) => (
            <div key={r.name} className="grid grid-cols-[1fr_32%_auto] items-center gap-2 border-b border-paper/5 py-1.5 last:border-0 sm:py-2">
              <span className="truncate text-paper/85">{r.name}</span>
              <span className="h-1.5 overflow-clip rounded-full bg-paper/10">
                <span
                  className={`anim-grow-x block h-full rounded-full ${r.status === "ok" ? "bg-paper/60" : "bg-signal"}`}
                  style={{ width: `${Math.max(r.level, 3)}%`, ...d(n) }}
                />
              </span>
              <span className={`rounded px-1.5 py-0.5 ${chip[r.status as keyof typeof chip]}`}>
                {label[r.status as keyof typeof label]}
              </span>
            </div>
          ))}
        </div>

        <div className="hidden min-h-0 flex-col rounded-md border border-paper/10 bg-paper/[0.03] p-2 sm:flex sm:p-3">
          <span className="text-paper/55">Entradas × saídas</span>
          <div className="mt-2 flex min-h-0 flex-1 items-end gap-1.5 sm:gap-2">
            {flow.map(([inn, out], n) => (
              <span key={n} className="flex h-full flex-1 items-end gap-0.5">
                <span className="anim-grow-y flex-1 rounded-t bg-paper/50" style={{ height: `${inn}%`, ...d(n) }} />
                <span className="anim-grow-y flex-1 rounded-t bg-signal" style={{ height: `${out}%`, ...d(n + 0.5) }} />
              </span>
            ))}
          </div>
          <div className="mt-2 flex gap-3 text-paper/55">
            <span className="flex items-center gap-1">
              <span className="size-2 rounded-sm bg-paper/50" /> Entradas
            </span>
            <span className="flex items-center gap-1">
              <span className="size-2 rounded-sm bg-signal" /> Saídas
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
