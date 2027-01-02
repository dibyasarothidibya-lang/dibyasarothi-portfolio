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
  const fill = dark ? "#242424" : accent ? "#F7F1E5" : "#FFFFFF";
  const stroke = dark ? "#242424" : accent ? "#B89A5E" : "#D7D4CE";
  const ink = dark ? "#FFFFFF" : "#242424";
  const subInk = dark ? "#D7D4CE" : "#505050";

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="4"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.25"
      />
      {accent && <rect x={x} y={y} width={w} height="3" fill="#B89A5E" />}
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
          fontSize="11"
          fontFamily="var(--font-inter), sans-serif"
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
      className="h-auto w-full border"
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-border)",
        borderRadius: "var(--radius-medium)",
      }}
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
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#777777" />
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
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#B89A5E" />
        </marker>
      </defs>

      <line x1="0" y1="32" x2="920" y2="32" stroke="#E7E5E1" strokeWidth="1" />
      <text
        x="24"
        y="21"
        fill="#777777"
        fontSize="11"
        fontWeight="600"
        letterSpacing="0.8"
        fontFamily="var(--font-inter), sans-serif"
      >
        ARCHITECTURE / {diagramKey.toUpperCase()}
      </text>

      {diagramKey === "mediguard" && (
        <g>
          <Box x={36} y={96} w={156} h={72} title="Next.js Client" sub="QR / DataMatrix" />
          <Box x={242} y={96} w={164} h={72} title="Django REST API" sub="Auth · Lookup" dark />
          <Box x={464} y={54} w={180} h={64} title="PostgreSQL + pgvector" sub="DGDA-aligned records" />
          <Box x={464} y={146} w={180} h={64} title="openFDA Retrieval" sub="Label & safety context" />
          <Box x={704} y={96} w={180} h={72} title="FastMCP + CRAG" sub="Tiered Gemini" accent />
          <line x1="192" y1="132" x2="240" y2="132" stroke="#777777" strokeWidth="1.4" markerEnd="url(#arr)" />
          <path d="M 406 122 L 434 122 V 86 H 462" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 406 142 L 434 142 V 178 H 462" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 644 86 L 674 86 V 122 H 702" stroke="#B89A5E" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
          <path d="M 644 178 L 674 178 V 142 H 702" stroke="#B89A5E" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
        </g>
      )}

      {diagramKey === "admind" && (
        <g>
          <Box x={36} y={96} w={156} h={72} title="admind-server" sub="Entrypoint · Shutdown" dark />
          <Box x={242} y={54} w={172} h={64} title="admind-api" sub="Axum · Argon2id · Keys" accent />
          <Box x={242} y={146} w={172} h={64} title="admind-config" sub="Env · SecretString" />
          <Box x={474} y={96} w={180} h={72} title="admind-core" sub="Traits · Domain · Audit" />
          <Box x={708} y={96} w={176} h={72} title="admind-db" sub="SQLite WAL · Migrations" />
          <path d="M 192 122 L 218 122 V 86 H 240" stroke="#B89A5E" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
          <path d="M 192 142 L 218 142 V 178 H 240" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 414 86 L 444 86 V 122 H 472" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 414 178 L 444 178 V 142 H 472" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <line x1="654" y1="132" x2="706" y2="132" stroke="#777777" strokeWidth="1.4" markerEnd="url(#arr)" />
        </g>
      )}

      {diagramKey === "data-harbour" && (
        <g>
          <Box x={36} y={52} w={168} h={52} title="Static HTML / APIs" sub="BeautifulSoup · JSON" />
          <Box x={36} y={116} w={168} h={52} title="JS Web Pages" sub="Playwright" />
          <Box x={36} y={180} w={168} h={52} title="Documents" sub="PDF · DOCX · XLSX" />
          <Box x={264} y={96} w={180} h={84} title="Extraction Guards" sub="SSRF · Loop checks" dark />
          <Box x={498} y={96} w={172} h={84} title="Normalize & Dedup" sub="Schema validation" accent />
          <Box x={724} y={96} w={160} h={84} title="Tenant Datasets" sub="Isolated workspace" />
          <path d="M 204 78 H 234 V 122 H 262" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <line x1="204" y1="142" x2="262" y2="142" stroke="#777777" strokeWidth="1.4" markerEnd="url(#arr)" />
          <path d="M 204 206 H 234 V 158 H 262" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <line x1="444" y1="138" x2="496" y2="138" stroke="#B89A5E" strokeWidth="1.5" markerEnd="url(#arrO)" />
          <line x1="670" y1="138" x2="722" y2="138" stroke="#777777" strokeWidth="1.4" markerEnd="url(#arr)" />
        </g>
      )}

      {diagramKey === "voiceops" && (
        <g>
          <Box x={36} y={96} w={160} h={72} title="Voice Adapters" sub="Twilio · Vapi · Retell" />
          <Box x={246} y={96} w={176} h={72} title="FastAPI Core" sub="RBAC · Rate limit" dark />
          <Box x={474} y={54} w={184} h={64} title="Agent Orchestrator" sub="Policy · RAG · Tools" accent />
          <Box x={474} y={146} w={184} h={64} title="PostgreSQL (RLS)" sub="org_id isolation" />
          <Box x={710} y={96} w={174} h={72} title="Redis + ARQ Worker" sub="Flows · Webhooks" />
          <line x1="196" y1="132" x2="244" y2="132" stroke="#777777" strokeWidth="1.4" markerEnd="url(#arr)" />
          <path d="M 422 122 L 448 122 V 86 H 472" stroke="#B89A5E" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
          <path d="M 422 142 L 448 142 V 178 H 472" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 658 86 L 684 86 V 122 H 708" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
        </g>
      )}

      {diagramKey === "clientforge" && (
        <g>
          <Box x={36} y={96} w={162} h={72} title="Next.js Workspace" sub="Org context" />
          <Box x={248} y={96} w={176} h={72} title="Django 5.1 Backend" sub="Server-side tenancy" dark />
          <Box x={478} y={54} w={178} h={64} title="PostgreSQL 17" sub="Locks · Audit logs" />
          <Box x={478} y={146} w={178} h={64} title="Billing Engine" sub="Decimal line-items" accent />
          <Box x={708} y={146} w={176} h={64} title="Stripe Webhooks" sub="Idempotent sync" />
          <line x1="198" y1="132" x2="246" y2="132" stroke="#777777" strokeWidth="1.4" markerEnd="url(#arr)" />
          <path d="M 424 122 L 450 122 V 86 H 476" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 424 142 L 450 142 V 178 H 476" stroke="#B89A5E" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
          <line x1="656" y1="178" x2="706" y2="178" stroke="#777777" strokeWidth="1.4" markerEnd="url(#arr)" />
        </g>
      )}

      {diagramKey === "omnios" && (
        <g>
          <Box x={36} y={64} w={170} h={58} title="Social Inboxes" sub="Incoming messages" />
          <Box x={36} y={148} w={170} h={58} title="Marketplaces" sub="Storefront orders" />
          <Box x={274} y={96} w={184} h={76} title="Express.js API" sub="Order normalization" dark />
          <Box x={516} y={96} w={164} h={76} title="OmniOS Queue" sub="Next.js workspace" accent />
          <Box x={734} y={96} w={150} h={76} title="Courier Dispatch" sub="Fulfillment sync" />
          <path d="M 206 93 H 240 V 124 H 272" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 206 177 H 240 V 146 H 272" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <line x1="458" y1="134" x2="514" y2="134" stroke="#B89A5E" strokeWidth="1.5" markerEnd="url(#arrO)" />
          <line x1="680" y1="134" x2="732" y2="134" stroke="#777777" strokeWidth="1.4" markerEnd="url(#arr)" />
        </g>
      )}

      {diagramKey === "primus" && (
        <g>
          <Box x={36} y={64} w={168} h={58} title="HubSpot CRM" sub="External records" />
          <Box x={36} y={148} w={168} h={58} title="QuickBooks Online" sub="Financial state" />
          <Box x={272} y={96} w={184} h={76} title="Drift Observer" sub="Detect divergence" dark />
          <Box x={514} y={96} w={172} h={76} title="Controlled Recovery" sub="State transitions" accent />
          <Box x={742} y={96} w={142} h={76} title="Verify State" sub="Independent check" />
          <path d="M 204 93 H 238 V 124 H 270" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 204 177 H 238 V 146 H 270" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <line x1="456" y1="134" x2="512" y2="134" stroke="#B89A5E" strokeWidth="1.5" markerEnd="url(#arrO)" />
          <line x1="686" y1="134" x2="740" y2="134" stroke="#777777" strokeWidth="1.4" markerEnd="url(#arr)" />
        </g>
      )}

      {diagramKey === "bhara-koto" && (
        <g>
          <Box x={36} y={96} w={168} h={72} title="MapLibre Client" sub="OpenFreeMap tiles" />
          <Box x={256} y={96} w={180} h={72} title="Django REST API" sub="BRTA · DMTCL" dark />
          <Box x={492} y={54} w={180} h={64} title="Transit Corridors" sub="Ordered bus / metro" />
          <Box x={492} y={146} w={180} h={64} title="Fare Matrices" sub="16-station Metro Rail" accent />
          <Box x={724} y={96} w={160} h={72} title="Crowd Reports" sub="Moderation queue" />
          <line x1="204" y1="132" x2="254" y2="132" stroke="#777777" strokeWidth="1.4" markerEnd="url(#arr)" />
          <path d="M 436 122 L 464 122 V 86 H 490" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
          <path d="M 436 142 L 464 142 V 178 H 490" stroke="#B89A5E" strokeWidth="1.5" fill="none" markerEnd="url(#arrO)" />
          <path d="M 672 86 L 698 86 V 122 H 722" stroke="#777777" strokeWidth="1.4" fill="none" markerEnd="url(#arr)" />
        </g>
      )}
    </svg>
  );
}
