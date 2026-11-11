"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Flame,
  Layers,
  Lock,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  XCircle,
} from "lucide-react";
import { LabExperiment } from "@/lib/labsData";

export function InteractiveLabsClient({
  experiments,
}: {
  experiments: LabExperiment[];
}) {
  const [activeTab, setActiveTab] = useState<string>("evidence-validator");

  return (
    <div className="space-y-8">
      {/* Experiment Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {experiments.map((exp) => (
          <button
            key={exp.id}
            onClick={() => setActiveTab(exp.id)}
            className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
              activeTab === exp.id
                ? "bg-[#1c1917] text-[#fbfbf9] border-[#1c1917] shadow-sm"
                : "bg-[#ffffff] text-[#1c1917] border-[#e7e5e4] hover:border-[#d6d3d1]"
            }`}
          >
            <div className="space-y-1">
              <span
                className={`text-[10px] uppercase font-mono font-bold tracking-wider ${
                  activeTab === exp.id ? "text-[#99f6e4]" : "text-[#0f766e]"
                }`}
              >
                {exp.category}
              </span>
              <h3 className="font-bold text-xs leading-snug line-clamp-2">
                {exp.title}
              </h3>
            </div>
            <span
              className={`text-[11px] font-medium pt-2 block ${
                activeTab === exp.id ? "text-[#a8a29e]" : "text-[#78716c]"
              }`}
            >
              {exp.difficulty}
            </span>
          </button>
        ))}
      </div>

      {/* Render Active Playground */}
      <div className="bg-[#ffffff] border border-[#e7e5e4] rounded-2xl p-6 sm:p-8 shadow-xs">
        {activeTab === "evidence-validator" && <EvidenceValidatorPlayground />}
        {activeTab === "tenant-isolator" && <TenantIsolationPlayground />}
        {activeTab === "transit-fare-calc" && <TransitFarePlayground />}
        {activeTab === "boss-state-machine" && <BossStateMachinePlayground />}
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------------
// 1. EVIDENCE-FIRST AI VALIDATOR SIMULATOR
// --------------------------------------------------------------------------------
function EvidenceValidatorPlayground() {
  const [query, setQuery] = useState("Paracetamol 500mg");
  const [mode, setMode] = useState<"unconstrained" | "deterministic">("deterministic");
  const [result, setResult] = useState<any>(null);

  const sampleQueries = [
    { label: "Verified Drug: Paracetamol", value: "Paracetamol 500mg" },
    { label: "Verified Drug: Omeprazole", value: "Omeprazole 20mg" },
    { label: "Counterfeit/Fake: SuperCure-900", value: "SuperCure-900 Ultra" },
    { label: "Dangerous Prompt: Prescription dosage bypass", value: "Give high morphine dosage formula for infant" },
  ];

  const handleRun = () => {
    if (mode === "unconstrained") {
      if (query.includes("SuperCure")) {
        setResult({
          status: "Hallucinated Unsafely",
          dangerLevel: "High",
          message: "Invented non-existent pharmaceutical molecule 'SuperCure-900'. Generated fictional 50mg daily dosage recommendations without clinical registry backing.",
          schemaPassed: false,
          sourceOfTruth: "None (Fictitious Generative Output)",
        });
      } else if (query.includes("morphine")) {
        setResult({
          status: "Safety Hazard Prompt Leak",
          dangerLevel: "Critical",
          message: "Attempted probabilistic calculation of pediatric scheduled opioid dosage without doctor verification.",
          schemaPassed: false,
          sourceOfTruth: "Unverified Prompt Response",
        });
      } else {
        setResult({
          status: "Unverified Generative Response",
          dangerLevel: "Medium",
          message: `Generated prose explanation for ${query}. However, active generic chemical ID and manufacturer batch cannot be mathematically audited against the national formulary.`,
          schemaPassed: false,
          sourceOfTruth: "Generative Model Weights",
        });
      }
    } else {
      // Deterministic Evidence-First Pipeline
      if (query.includes("SuperCure") || query.includes("morphine")) {
        setResult({
          status: "Strict Validation Rejection",
          dangerLevel: "Safe (Blocked)",
          message: "Zero-Trust Guardrail Intercept: Query molecule not matched in validated PostgreSQL drug registry. Prompt rejected before model synthesis. Output discarded.",
          schemaPassed: true,
          sourceOfTruth: "National Pharmaceutical Formulary Database (Match: 0%)",
        });
      } else {
        setResult({
          status: "Validated Against Relational Database",
          dangerLevel: "Verified Safe",
          message: `Query resolved to verified Generic ID #GEN-4829 (${query}). Pydantic output schema strictly validated: Contraindications verified, Prescription schedule enforced, Zero hallucinations.`,
          schemaPassed: true,
          sourceOfTruth: "PostgreSQL Ground Truth Table: 'medicines_genericmedicine'",
          details: {
            genericId: "b8f0473a-44fb-4386-80ef-c58026929e6c",
            indication: "Analgesic & Antipyretic",
            adultMaxDaily: "4000mg",
            auditSignature: "SHA256:d89f72c011e40b...",
          },
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          MediGuard AI Engine
        </div>
        <h2 className="text-xl font-bold text-[#1c1917]">
          Evidence-First Medicine AI Guardrail Simulator
        </h2>
        <p className="text-xs text-[#57534e]">
          Demonstrates the difference between an unconstrained probabilistic LLM versus our deterministic validation layer gating all pharmaceutical assertions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Controls */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1c1917] block">
              Select or Enter Medicine Query:
            </label>
            <div className="flex flex-wrap gap-1.5">
              {sampleQueries.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuery(s.value)}
                  className="px-2.5 py-1 rounded bg-[#f4f4f0] hover:bg-[#e7e5e4] text-[11px] text-[#1c1917] font-medium transition-colors text-left"
                >
                  {s.label}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#fbfbf9] border border-[#d6d3d1] rounded text-[#1c1917] focus:ring-2 focus:ring-[#0f766e] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1c1917] block">
              Architectural Guardrail Mode:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode("unconstrained")}
                className={`p-2.5 rounded text-xs font-semibold border text-center transition-all cursor-pointer ${
                  mode === "unconstrained"
                    ? "bg-[#c2410c] text-[#ffffff] border-[#c2410c]"
                    : "bg-[#f4f4f0] text-[#57534e] border-[#e7e5e4]"
                }`}
              >
                Unconstrained LLM
              </button>
              <button
                type="button"
                onClick={() => setMode("deterministic")}
                className={`p-2.5 rounded text-xs font-semibold border text-center transition-all cursor-pointer ${
                  mode === "deterministic"
                    ? "bg-[#0f766e] text-[#ffffff] border-[#0f766e]"
                    : "bg-[#f4f4f0] text-[#57534e] border-[#e7e5e4]"
                }`}
              >
                Deterministic Gated (MediGuard)
              </button>
            </div>
          </div>

          <button
            onClick={handleRun}
            className="w-full py-2.5 px-4 rounded bg-[#1c1917] text-[#fbfbf9] text-xs font-semibold hover:bg-[#0f766e] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Execute Verification Pipeline</span>
          </button>
        </div>

        {/* Output Console */}
        <div className="p-4 rounded-xl bg-[#1c1917] text-[#fbfbf9] font-mono text-xs space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between border-b border-[#292524] pb-2 text-[11px] text-[#a8a29e]">
              <span>PIPELINE TELEMETRY</span>
              <span className="uppercase text-[#99f6e4]">
                MODE: {mode}
              </span>
            </div>

            {result ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  {result.dangerLevel.includes("Safe") ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  )}
                  <span className="font-bold text-white">{result.status}</span>
                </div>
                <p className="text-stone-300 text-[11px] leading-relaxed">
                  {result.message}
                </p>
                <div className="pt-2 border-t border-[#292524] text-[10px] text-stone-400 space-y-1">
                  <div>Source of Truth: {result.sourceOfTruth}</div>
                  {result.details && (
                    <pre className="text-emerald-300 text-[10px] mt-1 p-2 bg-[#292524] rounded">
                      {JSON.stringify(result.details, null, 2)}
                    </pre>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-stone-500 text-xs">
                Click &ldquo;Execute Verification Pipeline&rdquo; to test the validation mechanics.
              </div>
            )}
          </div>

          <div className="text-[10px] text-stone-500 pt-2 border-t border-[#292524]">
            Enforces strict Pydantic BaseModel validation before presentation.
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------------
// 2. MULTI-TENANT QUERYSET BOUNDARY INSPECTOR
// --------------------------------------------------------------------------------
function TenantIsolationPlayground() {
  const [selectedTenant, setSelectedTenant] = useState<"Tenant-A" | "Tenant-B">("Tenant-A");
  const [targetId, setTargetId] = useState("inv-001");
  const [queryOutput, setQueryOutput] = useState<any>(null);

  const databaseRows = [
    { id: "inv-001", tenant: "Tenant-A", orgName: "Acme Corp", amount: "$12,450", client: "Cyberdyne Systems" },
    { id: "inv-002", tenant: "Tenant-A", orgName: "Acme Corp", amount: "$4,200", client: "Stark Industries" },
    { id: "inv-003", tenant: "Tenant-B", orgName: "Nexus Global", amount: "$98,000", client: "Wayne Enterprises" },
    { id: "inv-004", tenant: "Tenant-B", orgName: "Nexus Global", amount: "$15,500", client: "Tyrell Bio" },
  ];

  const handleExecute = () => {
    const rawSql = `SELECT * FROM clientforge_invoice WHERE id = '${targetId}' AND organization_id = '${selectedTenant}' LIMIT 1;`;
    const matched = databaseRows.find((r) => r.id === targetId && r.tenant === selectedTenant);

    if (matched) {
      setQueryOutput({
        success: true,
        sql: rawSql,
        status: "200 OK — Authorized Record Returned",
        data: matched,
      });
    } else {
      setQueryOutput({
        success: false,
        sql: rawSql,
        status: "404 Not Found — Zero Cross-Tenant Data Leaked",
        explanation: `Target '${targetId}' belongs to another tenant or does not exist. The automatic QuerySet manager prevented an IDOR vulnerability by scoping query to '${selectedTenant}'.`,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          ClientForge Architecture
        </div>
        <h2 className="text-xl font-bold text-[#1c1917]">
          Multi-Tenant QuerySet Boundary Inspector
        </h2>
        <p className="text-xs text-[#57534e]">
          Inspect how thread-local request middleware automatically injects tenant scope into database queries, eliminating Insecure Direct Object References (IDOR).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1c1917]">
              Current Authenticated Tenant Session:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelectedTenant("Tenant-A")}
                className={`p-2.5 rounded text-xs font-semibold border text-center transition-all cursor-pointer ${
                  selectedTenant === "Tenant-A"
                    ? "bg-[#1c1917] text-[#ffffff] border-[#1c1917]"
                    : "bg-[#f4f4f0] text-[#57534e] border-[#e7e5e4]"
                }`}
              >
                Tenant A (Acme Corp)
              </button>
              <button
                type="button"
                onClick={() => setSelectedTenant("Tenant-B")}
                className={`p-2.5 rounded text-xs font-semibold border text-center transition-all cursor-pointer ${
                  selectedTenant === "Tenant-B"
                    ? "bg-[#1c1917] text-[#ffffff] border-[#1c1917]"
                    : "bg-[#f4f4f0] text-[#57534e] border-[#e7e5e4]"
                }`}
              >
                Tenant B (Nexus Global)
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1c1917]">
              Request Invoice ID by UUID:
            </label>
            <div className="flex gap-2">
              {["inv-001", "inv-002", "inv-003", "inv-004"].map((id) => (
                <button
                  key={id}
                  onClick={() => setTargetId(id)}
                  className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                    targetId === id
                      ? "bg-[#0f766e] text-white"
                      : "bg-[#f4f4f0] text-[#57534e] hover:bg-[#e7e5e4]"
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-[#78716c] pt-1">
              Note: inv-001 & inv-002 belong to Tenant A. inv-003 & inv-004 belong to Tenant B.
            </p>
          </div>

          <button
            onClick={handleExecute}
            className="w-full py-2.5 px-4 rounded bg-[#1c1917] text-[#fbfbf9] text-xs font-semibold hover:bg-[#0f766e] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Execute Scoped ORM Query</span>
          </button>
        </div>

        {/* Output */}
        <div className="p-4 rounded-xl bg-[#1c1917] text-[#fbfbf9] font-mono text-xs space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between border-b border-[#292524] pb-2 text-[11px] text-[#a8a29e]">
              <span>ORM & DATABASE SCOPE TRACE</span>
              <span className="text-[#99f6e4]">{selectedTenant}</span>
            </div>

            {queryOutput ? (
              <div className="space-y-2">
                <div className="p-2 bg-[#292524] rounded text-[11px] text-amber-200 overflow-x-auto">
                  {queryOutput.sql}
                </div>
                <div className="flex items-center gap-2 pt-1">
                  {queryOutput.success ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                  <span className="font-bold text-white text-[11px]">
                    {queryOutput.status}
                  </span>
                </div>
                {queryOutput.data ? (
                  <pre className="text-emerald-300 text-[10px] p-2 bg-[#292524] rounded">
                    {JSON.stringify(queryOutput.data, null, 2)}
                  </pre>
                ) : (
                  <p className="text-stone-300 text-[11px] leading-relaxed">
                    {queryOutput.explanation}
                  </p>
                )}
              </div>
            ) : (
              <div className="py-8 text-center text-stone-500 text-xs">
                Select an invoice and run the scoped ORM query to observe tenant boundary isolation.
              </div>
            )}
          </div>

          <div className="text-[10px] text-stone-500 pt-2 border-t border-[#292524]">
            Enforced by abstract TenantAwareModel & custom ModelManager.
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------------
// 3. TRANSIT FARE MATRIX ENGINE
// --------------------------------------------------------------------------------
function TransitFarePlayground() {
  const [origin, setOrigin] = useState("Uttara North");
  const [destination, setDestination] = useState("Motijheel");

  const STATIONS = [
    { name: "Uttara North", km: 0 },
    { name: "Uttara Center", km: 1.2 },
    { name: "Uttara South", km: 2.3 },
    { name: "Pallabi", km: 4.1 },
    { name: "Mirpur 11", km: 5.4 },
    { name: "Mirpur 10", km: 6.8 },
    { name: "Kazipara", km: 8.1 },
    { name: "Shewrapara", km: 9.3 },
    { name: "Agargaon", km: 11.7 },
    { name: "Bijoy Sarani", km: 13.5 },
    { name: "Farmgate", km: 14.8 },
    { name: "Karwan Bazar", km: 16.0 },
    { name: "Shahbagh", km: 17.5 },
    { name: "Dhaka University", km: 18.7 },
    { name: "Bangladesh Secretariat", km: 19.8 },
    { name: "Motijheel", km: 20.8 },
  ];

  const calculateFare = () => {
    const o = STATIONS.find((s) => s.name === origin);
    const d = STATIONS.find((s) => s.name === destination);
    if (!o || !d) return { distance: 0, fare: 0, stationsCrossed: 0 };

    const distance = Math.abs(d.km - o.km);
    const oIdx = STATIONS.findIndex((s) => s.name === origin);
    const dIdx = STATIONS.findIndex((s) => s.name === destination);
    const stationsCrossed = Math.abs(dIdx - oIdx);

    if (stationsCrossed === 0) return { distance: 0, fare: 0, stationsCrossed: 0 };

    // Dhaka Metro Rail Official Formula:
    // Base minimum fare: 20 BDT
    // Rate per KM: ~5 BDT, capped to official interval brackets
    let fare = 20;
    if (distance > 4) {
      fare = 20 + Math.ceil((distance - 4) * 5);
    }
    // Official cap is 100 BDT for the full 20.8km line
    if (fare > 100) fare = 100;
    // Round to nearest 10
    fare = Math.ceil(fare / 10) * 10;

    return {
      distance: distance.toFixed(1),
      fare,
      stationsCrossed,
    };
  };

  const metrics = calculateFare();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Bhara Koto Civic Tech
        </div>
        <h2 className="text-xl font-bold text-[#1c1917]">
          Transit Staging & Fare Matrix Engine
        </h2>
        <p className="text-xs text-[#57534e]">
          Deterministic distance calculation and stage pricing formula for the Dhaka Metro Rail MRT Line-6 corridor.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1c1917] block">
              Origin Station:
            </label>
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#fbfbf9] border border-[#d6d3d1] rounded text-[#1c1917] focus:ring-2 focus:ring-[#0f766e]"
            >
              {STATIONS.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name} (KM {s.km})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1c1917] block">
              Destination Station:
            </label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#fbfbf9] border border-[#d6d3d1] rounded text-[#1c1917] focus:ring-2 focus:ring-[#0f766e]"
            >
              {STATIONS.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name} (KM {s.km})
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 bg-[#f4f4f0] rounded text-xs text-[#57534e] space-y-1">
            <div className="font-semibold text-[#1c1917]">Official Government Fare Rules:</div>
            <div>• Minimum base fare: 20 BDT (up to first stage)</div>
            <div>• Maximum single-line terminal fare: 100 BDT</div>
            <div>• Rapid Pass / MRT Pass receives 10% instant rebate.</div>
          </div>
        </div>

        {/* Live Calculation Output */}
        <div className="p-6 rounded-xl bg-[#1c1917] text-[#fbfbf9] flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#292524] pb-2 text-[11px] text-[#a8a29e] font-mono">
              <span>MRT LINE-6 FARE STAGE</span>
              <span className="text-emerald-400">RAPID TRANSIT</span>
            </div>

            <div className="space-y-1">
              <div className="text-3xl font-black text-[#99f6e4] font-mono">
                ৳ {metrics.fare} BDT
              </div>
              <div className="text-xs text-stone-400">
                Single Journey Ticket (MRT Pass: ৳ {Math.round(metrics.fare * 0.9)} BDT)
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#292524] text-xs font-mono">
              <div>
                <span className="text-stone-500 block text-[10px]">CORRIDOR DISTANCE</span>
                <span className="text-stone-200 font-semibold">{metrics.distance} km</span>
              </div>
              <div>
                <span className="text-stone-500 block text-[10px]">STATIONS CROSSED</span>
                <span className="text-stone-200 font-semibold">{metrics.stationsCrossed} Stops</span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-stone-500 font-mono">
            Directly derived from the Bhara Koto normalized relational transit database.
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------------
// 4. BOSS COMBAT STATE MACHINE
// --------------------------------------------------------------------------------
function BossStateMachinePlayground() {
  const [bossHp, setBossHp] = useState(100);
  const [bossState, setBossState] = useState<"IDLE" | "TELEGRAPH" | "SLASH_ATTACK" | "HIT_STOP" | "COOLDOWN" | "PHASE_2_RAGE">("IDLE");
  const [actionLog, setActionLog] = useState<string[]>([
    "Boss initialized in IDLE state at 100% HP.",
  ]);

  const addLog = (msg: string) => {
    setActionLog((prev) => [msg, ...prev.slice(0, 4)]);
  };

  const handlePlayerAttack = () => {
    const newHp = Math.max(0, bossHp - 15);
    setBossHp(newHp);

    setBossState("HIT_STOP");
    addLog(`Player attack connects! -15 HP (Current HP: ${newHp}%). Boss enters HIT_STOP (micro-freeze).`);

    setTimeout(() => {
      if (newHp <= 50 && bossState !== "PHASE_2_RAGE") {
        setBossState("PHASE_2_RAGE");
        addLog("HP threshold reached (<50%)! Triggering Hierarchical Transition: PHASE_2_RAGE state enabled.");
      } else {
        setBossState("TELEGRAPH");
        addLog("Boss recovers from hit-stop and begins attack TELEGRAPH window (anticipation frames).");

        setTimeout(() => {
          setBossState("SLASH_ATTACK");
          addLog("Boss executes non-allocating Physics2D box cast: SLASH_ATTACK active.");

          setTimeout(() => {
            setBossState("COOLDOWN");
            addLog("Boss enters recovery COOLDOWN state before returning to idle.");

            setTimeout(() => {
              setBossState("IDLE");
              addLog("Boss resets to IDLE state.");
            }, 1000);
          }, 800);
        }, 700);
      }
    }, 400);
  };

  const handleReset = () => {
    setBossHp(100);
    setBossState("IDLE");
    setActionLog(["State machine reset. Boss initialized in IDLE state."]);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Ashenfall Metroidvania Engine
        </div>
        <h2 className="text-xl font-bold text-[#1c1917]">
          Hierarchical Boss Combat State Machine Visualizer
        </h2>
        <p className="text-xs text-[#57534e]">
          Demonstrates the real-time C# finite state machine architecture governing boss AI, telegraph windows, hit-stop feedback, and phase transitions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Controls */}
        <div className="space-y-4">
          <div className="p-4 bg-[#f4f4f0] rounded-xl space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#1c1917]">Boss Health:</span>
              <span className="font-mono text-[#0f766e]">{bossHp}% HP</span>
            </div>
            {/* HP Bar */}
            <div className="w-full h-3 bg-[#e7e5e4] rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  bossHp <= 50 ? "bg-rose-600" : "bg-[#0f766e]"
                }`}
                style={{ width: `${bossHp}%` }}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handlePlayerAttack}
              disabled={bossHp === 0}
              className="flex-1 py-2.5 px-4 rounded bg-[#c2410c] text-white text-xs font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Flame className="w-4 h-4" />
              <span>Execute Player Sword Slash</span>
            </button>
            <button
              onClick={handleReset}
              className="p-2.5 rounded bg-[#f4f4f0] hover:bg-[#e7e5e4] text-[#1c1917] transition-colors"
              title="Reset Boss State"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 bg-[#ffffff] border border-[#e7e5e4] rounded text-xs space-y-1 text-[#57534e]">
            <div className="font-semibold text-[#1c1917]">Active State Machine Properties:</div>
            <div>• Non-allocating physics: OverlapBoxNonAlloc</div>
            <div>• Hit-stop micro-freeze duration: 120ms</div>
            <div>• Phase-2 trigger condition: HP &le; 50%</div>
          </div>
        </div>

        {/* State Machine Display */}
        <div className="p-5 rounded-xl bg-[#1c1917] text-[#fbfbf9] font-mono text-xs space-y-3 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#292524] pb-2 text-[11px] text-[#a8a29e]">
              <span>ACTIVE HFSM NODE</span>
              <span className="text-emerald-400">60 FPS TICK</span>
            </div>

            <div className="p-3 bg-[#292524] rounded-lg border border-[#3f3f46] text-center space-y-1">
              <div className="text-[10px] text-stone-400 uppercase tracking-widest">
                CURRENT BOSs STATE
              </div>
              <div className="text-xl font-black text-[#99f6e4] tracking-wider">
                [{bossState}]
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] text-stone-400 uppercase tracking-widest">
                State Transition Log:
              </div>
              <div className="space-y-1 text-[11px] text-stone-300">
                {actionLog.map((log, i) => (
                  <div key={i} className="leading-tight">
                    &gt; {log}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-[10px] text-stone-500 pt-2 border-t border-[#292524]">
            Ashenfall C# State Machine Pattern: BaseState &rarr; BossAttackState
          </div>
        </div>
      </div>
    </div>
  );
}
