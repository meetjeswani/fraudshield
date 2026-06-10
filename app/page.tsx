"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  BrainCircuit,
  Building2,
  ChevronRight,
  Download,
  FileSpreadsheet,
  FileText,
  Filter,
  Gauge,
  Network,
  Radar,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  Workflow
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  accounts,
  alerts,
  anomalyDistribution,
  clusterData,
  dailyFraudTrend,
  featureImportance,
  heatmap,
  kpis,
  networkEdges,
  networkNodes,
  riskDistribution,
  riskTimeline,
  scatter,
  type Account
} from "@/lib/data";
import { cn, riskLabel, riskTone } from "@/lib/utils";

const navItems = [
  ["Dashboard", ShieldAlert],
  ["Risk Monitoring", Gauge],
  ["Suspicious Accounts", Radar],
  ["Anomaly Detection", Activity],
  ["Fraud Intelligence", BrainCircuit],
  ["Network Analysis", Network],
  ["Investigator Assistant", Sparkles],
  ["Reports", FileText],
  ["Settings", Settings]
] as const;

const axis = { stroke: "#64748b", fontSize: 11 };
const grid = { stroke: "rgba(148, 163, 184, 0.12)" };

export default function Home() {
  const [selectedAccount, setSelectedAccount] = useState<Account>(accounts[0]);
  const [query, setQuery] = useState("");
  const filteredAccounts = useMemo(
    () => accounts.filter((account) => account.id.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <main className="min-h-screen text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-slate-950/80 p-4 backdrop-blur-2xl lg:block">
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-300/10">
            <ShieldAlert className="h-6 w-6 text-cyan-200" />
          </div>
          <div>
            <p className="text-lg font-bold">FraudShield</p>
            <p className="text-xs text-slate-400">Banking Fraud Intelligence Platform</p>
          </div>
        </div>
        <nav className="space-y-1">
          {navItems.map(([item, Icon]) => (
            <a
              key={item}
              href={`#${slug(item)}`}
              className="group flex h-10 items-center gap-3 rounded-md px-3 text-sm text-slate-300 transition hover:bg-white/[0.07] hover:text-white"
            >
              <Icon className="h-4 w-4 text-slate-500 transition group-hover:text-cyan-200" />
              {item}
            </a>
          ))}
        </nav>
        <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-red-400/20 bg-red-500/10 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-red-100">
            <AlertTriangle className="h-4 w-4" />
            Critical Alert
          </div>
          <p className="text-xs leading-5 text-slate-300">
            Ring-7 mule network confidence increased to 96.8%. Regulator export is ready.
          </p>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/65 px-4 py-3 backdrop-blur-xl md:px-6">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-cyan-200">
                <Building2 className="h-4 w-4" />
                BANKING FRAUD INTELLIGENCE PLATFORM
              </div>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">FraudShield</h1>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative min-w-0 sm:w-80">
                <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <Input
                  className="pl-9"
                  placeholder="Search account ID, cluster, case"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
              <Button variant="primary">
                <Sparkles className="h-4 w-4" />
                Risk Triage Center
              </Button>
            </div>
          </div>
        </header>

        <div className="space-y-8 px-4 py-6 md:px-6 xl:px-8">
          <ExecutiveDashboard />
          <SuspiciousAccounts
            accounts={filteredAccounts.length ? filteredAccounts : accounts}
            selectedAccount={selectedAccount}
            onSelect={setSelectedAccount}
          />
          <RiskProfile account={selectedAccount} />
          <AnomalyCenter />
          <FraudIntelligence />
          <NetworkAnalysis />
          <AIInvestigator account={selectedAccount} />
          <ReportsCenter />
          <SettingsPanel />
        </div>
      </div>
    </main>
  );
}

function ExecutiveDashboard() {
  return (
    <section id="dashboard" className="section-anchor space-y-5">
      <SectionTitle
        icon={BarChart3}
        title="Executive Dashboard"
        subtitle="Real-time fraud posture across anonymized account populations."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="p-4">
            <p className="text-xs text-slate-400">{kpi.label}</p>
            <div className="mt-3 flex items-end justify-between gap-2">
              <p className="text-2xl font-semibold">{kpi.value}</p>
              <Badge className="border-cyan-300/25 bg-cyan-300/10 text-cyan-100">{kpi.delta}</Badge>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-4">
        <ChartCard title="Risk Distribution Chart">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={riskDistribution} dataKey="value" nameKey="name" innerRadius={54} outerRadius={86} paddingAngle={3}>
                {riskDistribution.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Daily Fraud Trend Chart" className="xl:col-span-2">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={dailyFraudTrend}>
              <defs>
                <linearGradient id="alerts" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid {...grid} />
              <XAxis dataKey="day" {...axis} />
              <YAxis {...axis} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="alerts" stroke="#22d3ee" fill="url(#alerts)" strokeWidth={2} />
              <Line type="monotone" dataKey="high" stroke="#fb7185" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <LiveAlertFeed />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard title="Account Risk Heatmap">
          <div className="grid grid-cols-9 gap-2">
            {heatmap.map((cell) => (
              <div
                key={cell.id}
                className="h-11 rounded-md border border-white/10"
                style={{ background: heatColor(cell.score) }}
                title={`Risk ${cell.score}`}
              />
            ))}
          </div>
        </ChartCard>
        <ChartCard title="Alert Trend Timeline">
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={dailyFraudTrend}>
              <CartesianGrid {...grid} />
              <XAxis dataKey="day" {...axis} />
              <YAxis {...axis} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="score" stroke="#a78bfa" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </section>
  );
}

function SuspiciousAccounts({
  accounts,
  selectedAccount,
  onSelect
}: {
  accounts: Account[];
  selectedAccount: Account;
  onSelect: (account: Account) => void;
}) {
  return (
    <section id="suspicious-accounts" className="section-anchor space-y-5">
      <SectionTitle icon={Radar} title="Suspicious Account Monitoring" subtitle="Interactive risk queue with AI-scored mule account indicators." />
      <div className="flex flex-wrap gap-2">
        {["Risk Level", "Date Range", "Account Type", "Investigation Status"].map((filter) => (
          <Button key={filter} size="sm" variant="secondary">
            <Filter className="h-3.5 w-3.5" />
            {filter}
          </Button>
        ))}
      </div>
      <div className="overflow-hidden rounded-lg border border-white/10 bg-slate-950/50">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-white/[0.05] text-xs uppercase tracking-wide text-slate-400">
              <tr>
                {["Account ID", "Risk Score", "Risk Level", "Status", "Last Activity", "Anomaly Score", "Investigation Status"].map((header) => (
                  <th key={header} className="px-4 py-3 font-medium">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {accounts.map((account) => (
                <tr
                  key={account.id}
                  className={cn("cursor-pointer transition hover:bg-white/[0.05]", selectedAccount.id === account.id && "bg-cyan-300/10")}
                  onClick={() => onSelect(account)}
                >
                  <td className="px-4 py-4 font-semibold text-cyan-100">{account.id}</td>
                  <td className="px-4 py-4">{account.riskScore}</td>
                  <td className="px-4 py-4"><Badge className={riskTone(account.riskScore)}>{riskLabel(account.riskScore)}</Badge></td>
                  <td className="px-4 py-4 text-slate-300">{account.status}</td>
                  <td className="px-4 py-4 text-slate-400">{account.lastActivity}</td>
                  <td className="px-4 py-4">{account.anomalyScore}</td>
                  <td className="px-4 py-4 text-slate-300">{account.investigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function RiskProfile({ account }: { account: Account }) {
  return (
    <section id="risk-monitoring" className="section-anchor space-y-5">
      <SectionTitle icon={Gauge} title="Account Risk Profile" subtitle={`Selected account ${account.id} with explainable AI feature attribution.`} />
      <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Account ID</p>
              <p className="mt-1 text-2xl font-semibold">{account.id}</p>
            </div>
            <Badge className={riskTone(account.riskScore)}>{account.investigation}</Badge>
          </div>
          <RiskGauge value={account.riskScore} />
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Metric label="Current Risk Score" value={`${account.riskScore}/100`} />
            <Metric label="Anomaly Score" value={`${account.anomalyScore}/100`} />
            <Metric label="Velocity Change" value={account.velocity} />
            <Metric label="Cluster" value={account.cluster} />
          </div>
        </Card>
        <div className="grid gap-4 xl:grid-cols-2">
          <ChartCard title="Historical Risk Timeline">
            <ResponsiveContainer width="100%" height={230}>
              <LineChart data={riskTimeline}>
                <CartesianGrid {...grid} />
                <XAxis dataKey="time" {...axis} />
                <YAxis domain={[0, 100]} {...axis} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="score" stroke="#fb7185" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Feature Importance Graph">
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={featureImportance} layout="vertical">
                <CartesianGrid {...grid} />
                <XAxis type="number" {...axis} />
                <YAxis dataKey="feature" type="category" {...axis} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="contribution" fill="#22d3ee" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Top Contributing Features</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-4">
              {featureImportance.map((feature) => (
                <div key={feature.feature} className="rounded-md border border-white/10 bg-white/[0.04] p-4">
                  <p className="font-semibold text-cyan-100">{feature.feature}</p>
                  <div className="mt-3 h-2 rounded-full bg-slate-800">
                    <div className="h-2 rounded-full bg-cyan-300" style={{ width: `${feature.contribution}%` }} />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{feature.contribution}% contribution</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function AnomalyCenter() {
  return (
    <section id="anomaly-detection" className="section-anchor space-y-5">
      <SectionTitle icon={Activity} title="Anomaly Detection Center" subtitle="Model outputs from behavioral embeddings, PCA projections, and outlier scoring." />
      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard title="Anomaly Score Distribution">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={anomalyDistribution}>
              <CartesianGrid {...grid} />
              <XAxis dataKey="bucket" {...axis} />
              <YAxis {...axis} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="accounts" fill="#38bdf8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="PCA Visualization">
          <ResponsiveContainer width="100%" height={230}>
            <ScatterChart>
              <CartesianGrid {...grid} />
              <XAxis dataKey="x" name="PC1" {...axis} />
              <YAxis dataKey="y" name="PC2" {...axis} />
              <Tooltip contentStyle={tooltipStyle} />
              <Scatter data={scatter} fill="#22d3ee">
                {scatter.map((item, index) => <Cell key={index} fill={statusColor(item.category)} />)}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Cluster Visualization">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={clusterData}>
              <CartesianGrid {...grid} />
              <XAxis dataKey="cluster" {...axis} />
              <YAxis {...axis} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="risk" fill="#a78bfa" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Outlier Detection Scatter Plot">
          <ResponsiveContainer width="100%" height={230}>
            <ScatterChart>
              <CartesianGrid {...grid} />
              <XAxis dataKey="x" {...axis} />
              <YAxis dataKey="z" {...axis} />
              <Tooltip contentStyle={tooltipStyle} />
              <Scatter data={scatter} fill="#fb7185" />
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        {["Normal", "Suspicious", "High Risk", "Critical"].map((status) => (
          <Badge key={status} className={cn("justify-center py-3", statusBadge(status))}>{status}</Badge>
        ))}
      </div>
    </section>
  );
}

function FraudIntelligence() {
  return (
    <section id="fraud-intelligence" className="section-anchor space-y-5">
      <SectionTitle icon={BrainCircuit} title="Fraud Intelligence Center" subtitle="AI-generated pattern intelligence for operations, risk, and compliance teams." />
      <div className="grid gap-4 xl:grid-cols-3">
        <InsightCard title="Fraud Pattern Summary" value="Synthetic ID + pass-through mule routing" detail="Ring-7 shows tight timing correlation, small inbound deposits, and consolidated outbound transfers to offshore wallet W-14." />
        <InsightCard title="Emerging Risk Trends" value="+38% escalation velocity" detail="Dormant retail accounts with recent SIM-change events are overrepresented in high-risk clusters this week." />
        <InsightCard title="Behavioral Insights" value="4 dominant indicators" detail="Feature F1834 and F276 indicate abnormal beneficiary entropy and repeated circular payment hops." />
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <Ranking title="Most Suspicious Accounts" items={["A4821 - 94", "A7390 - 88", "A1184 - 83"]} />
        <Ranking title="Highest Risk Clusters" items={["Ring-7 - 96", "Cluster-12 - 83", "Cluster-4 - 74"]} />
        <Ranking title="Rapidly Escalating Accounts" items={["A4821 +38%", "A7390 +31%", "A1184 +26%"]} />
      </div>
    </section>
  );
}

function NetworkAnalysis() {
  return (
    <section id="network-analysis" className="section-anchor space-y-5">
      <SectionTitle icon={Network} title="Network Analysis" subtitle="Victim to mule to fraudster graph with risk-colored nodes and suspicious path highlighting." />
      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <Card className="overflow-hidden p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              {["Zoom", "Pan", "Filter", "Highlight suspicious nodes"].map((label) => <Button key={label} size="sm" variant="secondary">{label}</Button>)}
            </div>
            <Badge className="border-red-400/30 bg-red-500/10 text-red-100">Fraud ring confidence 96.8%</Badge>
          </div>
          <div className="relative h-[420px] rounded-lg border border-white/10 bg-slate-950/60">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              {networkEdges.map(([from, to]) => {
                const a = networkNodes.find((node) => node.id === from)!;
                const b = networkNodes.find((node) => node.id === to)!;
                return <line key={`${from}-${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(34, 211, 238, 0.38)" strokeWidth="0.5" />;
              })}
              {networkNodes.map((node) => (
                <g key={node.id}>
                  <circle cx={node.x} cy={node.y} r={node.risk > 80 ? 4.8 : 3.8} fill={nodeFill(node.risk)} stroke="rgba(255,255,255,0.72)" strokeWidth="0.35" />
                  <text x={node.x + 5} y={node.y + 1} fill="#cbd5e1" fontSize="2.8">{node.label}</text>
                </g>
              ))}
            </svg>
          </div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Network Signals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Metric label="Connected Accounts" value="7 direct / 184 cluster" />
            <Metric label="Potential Mule Networks" value="3 active rings" />
            <Metric label="Risky Connections" value="27 high-risk edges" />
            <Metric label="Fraud Rings" value="Ring-7 primary" />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function AIInvestigator({ account }: { account: Account }) {
  return (
    <section id="ai-investigator" className="section-anchor space-y-5">
      <SectionTitle icon={Sparkles} title="Investigator Assistant" subtitle="Copilot workspace for investigation narratives, root cause analysis, and action recommendations." />
      <div className="grid gap-4 xl:grid-cols-[1fr_380px]">
        <Card className="p-5">
          <div className="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-cyan-300/10 text-cyan-100">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">FraudShield Copilot</p>
              <p className="text-sm text-slate-400">Generated investigation report for {account.id}</p>
            </div>
          </div>
          <div className="space-y-4 text-sm leading-6 text-slate-300">
            <ChatBlock speaker="Investigator" text={`Generate a concise investigation report for ${account.id}.`} />
            <ChatBlock
              speaker="FraudShield AI"
              ai
              text={`${account.id} flagged as ${riskLabel(account.riskScore)} Risk.\n\nObserved anomalies:\n- Significant deviation from peer accounts.\n- Multiple high-risk behavioral indicators.\n- Strong anomaly score detected.\n\nRecommended Actions:\n- Enhanced KYC verification.\n- Temporary monitoring.\n- Manual review.`}
            />
          </div>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Report Structure</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Metric label="Summary" value="Probable mule account in Ring-7 transfer path." />
            <Metric label="Root Cause Analysis" value="Peer deviation, velocity burst, beneficiary entropy." />
            <Metric label="Risk Factors" value="F1834, F276, F44, F3895." />
            <Metric label="Recommended Actions" value="KYC refresh, restrictions, manual case review." />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function ReportsCenter() {
  const reports = ["Executive Risk Report", "Fraud Investigation Report", "High Risk Account Summary", "Compliance Report"];
  return (
    <section id="reports" className="section-anchor space-y-5">
      <SectionTitle icon={FileText} title="Reports Center" subtitle="Bank and regulator-ready exports for fraud operations and compliance evidence." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {reports.map((report) => (
          <Card key={report} className="p-5">
            <FileSpreadsheet className="mb-5 h-7 w-7 text-cyan-200" />
            <p className="min-h-12 font-semibold">{report}</p>
            <p className="mt-2 text-sm text-slate-400">Includes case metadata, model scores, explainability, and reviewer actions.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["PDF", "Excel", "CSV"].map((type) => (
                <Button key={type} size="sm" variant="secondary">
                  <Download className="h-3.5 w-3.5" />
                  {type}
                </Button>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function SettingsPanel() {
  return (
    <section id="settings" className="section-anchor space-y-5">
      <SectionTitle icon={Settings} title="Settings" subtitle="Risk policy controls, model governance, alert routing, and compliance thresholds." />
      <div className="grid gap-4 xl:grid-cols-3">
        <InsightCard title="Risk Score Policy" value="0-30 Green, 31-70 Yellow, 71-100 Red" detail="Thresholds align to the platform-wide risk color model." />
        <InsightCard title="Model Governance" value="Explainability enabled" detail="Feature attribution and drift monitoring are active for all high-risk decisions." />
        <InsightCard title="Notification System" value="Critical popups enabled" detail="Real-time risk updates and investigation notifications route to fraud ops." />
      </div>
    </section>
  );
}

function SectionTitle({ icon: Icon, title, subtitle }: { icon: LucideIcon; title: string; subtitle: string }) {
  return (
    <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-cyan-200">
          <Icon className="h-4 w-4" />
          <span>FraudShield</span>
        </div>
        <h2 className="text-xl font-semibold md:text-2xl">{title}</h2>
        <p className="mt-1 max-w-3xl text-sm text-slate-400">{subtitle}</p>
      </div>
    </div>
  );
}

function ChartCard({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function LiveAlertFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Alert Feed</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert) => (
          <div key={`${alert.account}-${alert.time}`} className="rounded-md border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-center justify-between gap-2">
              <Badge className={severityTone(alert.severity)}>{alert.severity}</Badge>
              <span className="text-xs text-slate-500">{alert.time}</span>
            </div>
            <p className="mt-2 text-sm font-medium">{alert.title}</p>
            <p className="mt-1 text-xs text-slate-400">{alert.account}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function RiskGauge({ value }: { value: number }) {
  return (
    <div className="my-7 flex justify-center">
      <div
        className="grid h-52 w-52 place-items-center rounded-full"
        style={{ background: `conic-gradient(#ef4444 ${value * 3.6}deg, rgba(148,163,184,0.14) 0deg)` }}
      >
        <div className="grid h-40 w-40 place-items-center rounded-full border border-white/10 bg-slate-950">
          <div className="text-center">
            <p className="text-5xl font-semibold">{value}</p>
            <p className="text-sm text-slate-400">Risk score</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.04] p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 font-semibold text-slate-100">{value}</p>
    </div>
  );
}

function InsightCard({ title, value, detail }: { title: string; value: string; detail: string }) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-cyan-300/25 bg-cyan-300/10 text-cyan-100">
        <Workflow className="h-5 w-5" />
      </div>
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-2 text-xl font-semibold">{value}</p>
      <p className="mt-3 text-sm leading-6 text-slate-400">{detail}</p>
    </Card>
  );
}

function Ranking({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => (
          <div key={item} className="flex items-center justify-between rounded-md bg-white/[0.04] p-3">
            <span className="text-sm text-slate-300">{item}</span>
            <ChevronRight className="h-4 w-4 text-slate-500" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function ChatBlock({ speaker, text, ai }: { speaker: string; text: string; ai?: boolean }) {
  return (
    <div className={cn("rounded-lg border p-4", ai ? "border-cyan-300/20 bg-cyan-300/10" : "border-white/10 bg-white/[0.04]")}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{speaker}</p>
      <p className="whitespace-pre-line">{text}</p>
    </div>
  );
}

function slug(value: string) {
  return value.toLowerCase().replaceAll(" ", "-");
}

function heatColor(score: number) {
  if (score <= 30) return "rgba(52, 211, 153, 0.28)";
  if (score <= 70) return "rgba(251, 191, 36, 0.34)";
  return "rgba(239, 68, 68, 0.45)";
}

function nodeFill(score: number) {
  if (score <= 30) return "#34d399";
  if (score <= 70) return "#fbbf24";
  return "#ef4444";
}

function statusColor(status: string) {
  return status === "Critical" ? "#ef4444" : status === "High Risk" ? "#fb7185" : status === "Suspicious" ? "#fbbf24" : "#34d399";
}

function statusBadge(status: string) {
  return status === "Critical"
    ? "border-red-400/30 bg-red-500/10 text-red-100"
    : status === "High Risk"
      ? "border-rose-300/30 bg-rose-400/10 text-rose-100"
      : status === "Suspicious"
        ? "border-amber-300/30 bg-amber-300/10 text-amber-100"
        : "border-emerald-300/30 bg-emerald-300/10 text-emerald-100";
}

function severityTone(severity: string) {
  return severity === "Critical"
    ? "border-red-400/30 bg-red-500/10 text-red-100"
    : severity === "High"
      ? "border-rose-300/30 bg-rose-400/10 text-rose-100"
      : severity === "Medium"
        ? "border-amber-300/30 bg-amber-300/10 text-amber-100"
        : "border-emerald-300/30 bg-emerald-300/10 text-emerald-100";
}

const tooltipStyle = {
  background: "rgba(2, 6, 23, 0.94)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 8,
  color: "#e2e8f0"
};
