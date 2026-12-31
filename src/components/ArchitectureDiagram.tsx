import type { ArchitectureBlock } from "@/lib/portfolioData";

function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  accent = false,
  dark = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  accent?: boolean;
  dark?: boolean;
}) {
  const fill = dark ? "#111110" : accent ? "#fff4ec" : "#ffffff";
  const stroke = dark ? "#111110" : accent ? "#e56a17" : "#cfccc4";
  const ink = dark ? "#ffffff" : "#111110";
  const subInk = dark ? "#b8b5ac" : "#5e5c56";

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="1.25" />
      {accent && <rect x={x} y={y} width={w} height="3" fill="#e56a17" />}
      <text
        x={x + w / 2}
        y={y + (sub ? h / 2 - 4 : h / 2 + 4)}
        textAnchor="middle"
        fill={ink}
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-inter), sans-serif"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 14}
          textAnchor="middle"
          fill={subInk}
          fontSize="10.5"
          fontFamily="var(--font-mono), monospace"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

export function ArchitectureDiagram({
  diagramKey,
}: {
  diagramKey: ArchitectureBlock["diagramKey"];
}) {
  return (
    <svg
      viewBox="0 0 920 260"
      className="h-auto w-full border border-[#e5e2dc] bg-[#faf9f6]"
      role="img"
      aria-label={`System architecture diagram for ${diagramKey}`}
    >
      <defs>
        <marker
          id="arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#706e67" />
        </marker>
        <marker
          id="arrO"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#e56a17" />
        </marker>
      </defs>

      {/* Subtle architectural frame lines */}
      <line x1="0" y1="32" x2="920" y2="32" stroke="#ebe8e1" strokeWidth="1" />
      <text
        x="24"
        y="21"
        fill="#706e67"
        fontSize="10"
        letterSpacing="1.2"
        fontFamily="var(--font-mono), monospace"
      >
        ARCHITECTURE / {diagramKey.toUpperCase()}
      </text>

      {diagramKey === "mediguard" && (
        <g>
          <Box x={36} y={96} w={156} h={72} title="Next.js Client" sub="QR / DataMatrix" />
          <Box x={242} y={96} w={164} h={72} title="Django REST API" sub="Auth · Lookup" dark />
          <Box x={464} y={54} w={180} h={64} title="PostgreSQL Registry" sub="DGDA-aligned records" />
          <Box x={464} y={146} w={180} h={64} title="openFDA Retrieval" sub="Label & safety context" />
          <Box x={704} y={96} w={180} h={72} title="Schema-Gated AI" sub="Validated explanation" accent />
          <line x1="192" y1="132" x2="240" y2="132" stroke="#706e67" strokeWidth="1.4" markerEnd="url(#arr)" />
          <path d="M 406 122 L 434 122 V 86 H 462" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 406 142 L 434 142 V 178 H 462" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 644 86 L 674 86 V 122 H 702" stroke="#e56a17" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
          <path d="M 644 178 L 674 178 V 142 H 702" stroke="#e56a17" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
        </g>
      )}

      {diagramKey === "data-harbour" && (
        <g>
          <Box x={36} y={52} w={168} h={52} title="Static HTML / APIs" sub="BeautifulSoup · JSON" />
          <Box x={36} y={116} w={168} h={52} title="JS Web Pages" sub="Playwright" />
          <Box x={36} y={180} w={168} h={52} title="Documents" sub="PDF · DOCX · XLSX" />
          <Box x={264} y={96} w={180} h={84} title="Extraction Guards" sub="SSRF · Pagination Loop" dark />
          <Box x={498} y={96} w={172} h={84} title="Normalize & Dedup" sub="Schema validation" accent />
          <Box x={724} y={96} w={160} h={84} title="Tenant Datasets" sub="Isolated workspace" />
          <path d="M 204 78 H 234 V 122 H 262" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <line x1="204" y1="142" x2="262" y2="142" stroke="#706e67" strokeWidth="1.4" markerEnd="url(#arr)" />
          <path d="M 204 206 H 234 V 158 H 262" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <line x1="444" y1="138" x2="496" y2="138" stroke="#e56a17" strokeWidth="1.5" markerEnd="url(#arrO)" />
          <line x1="670" y1="138" x2="722" y2="138" stroke="#706e67" strokeWidth="1.4" markerEnd="url(#arr)" />
        </g>
      )}

      {diagramKey === "voiceops" && (
        <g>
          <Box x={36} y={96} w={160} h={72} title="Voice Adapters" sub="Twilio · Vapi · Retell" />
          <Box x={246} y={96} w={176} h={72} title="FastAPI Core" sub="RBAC · Rate limit" dark />
          <Box x={474} y={54} w={184} h={64} title="Agent Orchestrator" sub="Policy · RAG · Tools" accent />
          <Box x={474} y={146} w={184} h={64} title="PostgreSQL (RLS)" sub="org_id isolation" />
          <Box x={710} y={96} w={174} h={72} title="Redis + ARQ Worker" sub="Flows · Webhooks" />
          <line x1="196" y1="132" x2="244" y2="132" stroke="#706e67" strokeWidth="1.4" markerEnd="url(#arr)" />
          <path d="M 422 122 L 448 122 V 86 H 472" stroke="#e56a17" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
          <path d="M 422 142 L 448 142 V 178 H 472" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 658 86 L 684 86 V 122 H 708" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
        </g>
      )}

      {diagramKey === "clientforge" && (
        <g>
          <Box x={36} y={96} w={162} h={72} title="Next.js Workspace" sub="Org context" />
          <Box x={248} y={96} w={176} h={72} title="Tenant Middleware" sub="Membership & RBAC" dark />
          <Box x={478} y={54} w={178} h={64} title="PostgreSQL" sub="Tenant-scoped ORM" />
          <Box x={478} y={146} w={178} h={64} title="Billing Engine" sub="Decimal line-items" accent />
          <Box x={708} y={146} w={176} h={64} title="Stripe Webhooks" sub="Idempotent sync" />
          <line x1="198" y1="132" x2="246" y2="132" stroke="#706e67" strokeWidth="1.4" markerEnd="url(#arr)" />
          <path d="M 424 122 L 450 122 V 86 H 476" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 424 142 L 450 142 V 178 H 476" stroke="#e56a17" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
          <line x1="656" y1="178" x2="706" y2="178" stroke="#706e67" strokeWidth="1.4" markerEnd="url(#arr)" />
        </g>
      )}

      {diagramKey === "omnios" && (
        <g>
          <Box x={36} y={64} w={170} h={58} title="Social Inboxes" sub="Incoming messages" />
          <Box x={36} y={148} w={170} h={58} title="Marketplaces" sub="Storefront orders" />
          <Box x={274} y={96} w={184} h={76} title="Express.js API" sub="Order normalization" dark />
          <Box x={516} y={96} w={164} h={76} title="OmniOS Queue" sub="Next.js workspace" accent />
          <Box x={734} y={96} w={150} h={76} title="Courier Dispatch" sub="Fulfillment sync" />
          <path d="M 206 93 H 240 V 124 H 272" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 206 177 H 240 V 146 H 272" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <line x1="458" y1="134" x2="514" y2="134" stroke="#e56a17" strokeWidth="1.5" markerEnd="url(#arrO)" />
          <line x1="680" y1="134" x2="732" y2="134" stroke="#706e67" strokeWidth="1.4" markerEnd="url(#arr)" />
        </g>
      )}

      {diagramKey === "bhara-koto" && (
        <g>
          <Box x={36} y={96} w={168} h={72} title="Mobile Web Client" sub="Origin → Dest" />
          <Box x={256} y={96} w={180} h={72} title="Django API" sub="Stage lookup" dark />
          <Box x={492} y={54} w={180} h={64} title="PostgreSQL Routes" sub="Ordered stops" />
          <Box x={492} y={146} w={180} h={64} title="Fare Matrices" sub="Bus · Metro Rail" accent />
          <Box x={724} y={96} w={160} h={72} title="Fare Breakdown" sub="JSON response" />
          <line x1="204" y1="132" x2="254" y2="132" stroke="#706e67" strokeWidth="1.4" markerEnd="url(#arr)" />
          <path d="M 436 122 L 464 122 V 86 H 490" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 436 142 L 464 142 V 178 H 490" stroke="#e56a17" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
          <path d="M 672 86 L 698 86 V 122 H 722" stroke="#706e67" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
        </g>
      )}
    </svg>
  );
}
