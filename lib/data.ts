export type Account = {
  id: string;
  type: string;
  riskScore: number;
  anomalyScore: number;
  status: string;
  lastActivity: string;
  investigation: string;
  velocity: string;
  cluster: string;
};

export const accounts: Account[] = [
  { id: "A4821", type: "Retail", riskScore: 94, anomalyScore: 97, status: "Frozen Watch", lastActivity: "4 min ago", investigation: "Active Review", velocity: "+38%", cluster: "Ring-7", },
  { id: "A7390", type: "SME", riskScore: 88, anomalyScore: 91, status: "Restricted", lastActivity: "11 min ago", investigation: "Escalated", velocity: "+31%", cluster: "Ring-7" },
  { id: "A1184", type: "Retail", riskScore: 83, anomalyScore: 86, status: "Monitored", lastActivity: "18 min ago", investigation: "Case Open", velocity: "+26%", cluster: "Cluster-12" },
  { id: "A9055", type: "Corporate", riskScore: 76, anomalyScore: 81, status: "Monitored", lastActivity: "26 min ago", investigation: "Queued", velocity: "+19%", cluster: "Cluster-4" },
  { id: "A2219", type: "Retail", riskScore: 68, anomalyScore: 74, status: "Normal", lastActivity: "42 min ago", investigation: "Watching", velocity: "+12%", cluster: "Peer-18" },
  { id: "A6003", type: "Retail", riskScore: 55, anomalyScore: 49, status: "Normal", lastActivity: "1 hr ago", investigation: "None", velocity: "+7%", cluster: "Peer-18" },
  { id: "A3176", type: "SME", riskScore: 43, anomalyScore: 38, status: "Normal", lastActivity: "2 hr ago", investigation: "None", velocity: "-2%", cluster: "Peer-2" },
  { id: "A0442", type: "Retail", riskScore: 28, anomalyScore: 22, status: "Normal", lastActivity: "3 hr ago", investigation: "None", velocity: "-8%", cluster: "Peer-2" }
];

export const kpis = [
  { label: "Total Accounts Monitored", value: "12.84M", delta: "+2.4%", tone: "cyan" },
  { label: "High Risk Accounts", value: "18,742", delta: "+6.1%", tone: "red" },
  { label: "Medium Risk Accounts", value: "126,390", delta: "-1.8%", tone: "amber" },
  { label: "Fraud Alerts Today", value: "2,418", delta: "+14.2%", tone: "red" },
  { label: "Average Risk Score", value: "42.7", delta: "+3.9 pts", tone: "blue" },
  { label: "Accounts Under Investigation", value: "4,982", delta: "+277", tone: "violet" }
];

export const riskDistribution = [
  { name: "Low", value: 62, fill: "#34d399" },
  { name: "Medium", value: 27, fill: "#fbbf24" },
  { name: "High", value: 8, fill: "#fb7185" },
  { name: "Critical", value: 3, fill: "#ef4444" }
];

export const dailyFraudTrend = [
  { day: "Mon", alerts: 1420, high: 316, score: 38 },
  { day: "Tue", alerts: 1588, high: 388, score: 41 },
  { day: "Wed", alerts: 1492, high: 365, score: 39 },
  { day: "Thu", alerts: 1844, high: 486, score: 44 },
  { day: "Fri", alerts: 2112, high: 612, score: 48 },
  { day: "Sat", alerts: 1906, high: 557, score: 46 },
  { day: "Sun", alerts: 2418, high: 811, score: 53 }
];

export const heatmap = Array.from({ length: 36 }, (_, index) => {
  const score = [18, 27, 39, 51, 64, 77, 88, 92, 24, 31, 45, 58][index % 12] + Math.floor(index / 12) * 2;
  return { id: index, score: Math.min(score, 98) };
});

export const alerts = [
  { severity: "Critical", title: "Mule transfer chain detected", account: "A4821", time: "12 sec ago" },
  { severity: "High", title: "Unusual cash-in cash-out velocity", account: "A7390", time: "2 min ago" },
  { severity: "High", title: "Dormant account behavior break", account: "A1184", time: "8 min ago" },
  { severity: "Medium", title: "New beneficiary risk drift", account: "A2219", time: "18 min ago" },
  { severity: "Low", title: "Geo pattern variance", account: "A3176", time: "26 min ago" }
];

export const featureImportance = [
  { feature: "F1834", contribution: 34 },
  { feature: "F276", contribution: 27 },
  { feature: "F44", contribution: 21 },
  { feature: "F3895", contribution: 18 }
];

export const riskTimeline = [
  { time: "08:00", score: 46 },
  { time: "10:00", score: 52 },
  { time: "12:00", score: 67 },
  { time: "14:00", score: 79 },
  { time: "16:00", score: 88 },
  { time: "18:00", score: 94 }
];

export const anomalyDistribution = [
  { bucket: "0-20", accounts: 4200 },
  { bucket: "21-40", accounts: 3100 },
  { bucket: "41-60", accounts: 1420 },
  { bucket: "61-80", accounts: 640 },
  { bucket: "81-100", accounts: 218 }
];

export const scatter = Array.from({ length: 46 }, (_, index) => ({
  x: 8 + ((index * 17) % 84),
  y: 10 + ((index * 29) % 82),
  z: 20 + ((index * 11) % 70),
  category: index > 38 ? "Critical" : index > 30 ? "High Risk" : index > 20 ? "Suspicious" : "Normal"
}));

export const clusterData = [
  { cluster: "Ring-7", risk: 96, accounts: 184, value: 22.8 },
  { cluster: "Cluster-12", risk: 83, accounts: 91, value: 8.9 },
  { cluster: "Cluster-4", risk: 74, accounts: 126, value: 13.4 },
  { cluster: "Peer-18", risk: 59, accounts: 420, value: 5.1 },
  { cluster: "Peer-2", risk: 29, accounts: 1180, value: 1.9 }
];

export const networkNodes = [
  { id: "V-201", label: "Victim V-201", x: 8, y: 42, risk: 18 },
  { id: "V-942", label: "Victim V-942", x: 12, y: 70, risk: 22 },
  { id: "A4821", label: "Mule A4821", x: 42, y: 38, risk: 94 },
  { id: "A7390", label: "Mule A7390", x: 45, y: 66, risk: 88 },
  { id: "A1184", label: "Mule A1184", x: 62, y: 52, risk: 83 },
  { id: "F-77", label: "Fraudster F-77", x: 88, y: 48, risk: 99 },
  { id: "W-14", label: "Wallet W-14", x: 76, y: 22, risk: 78 }
];

export const networkEdges = [
  ["V-201", "A4821"], ["V-942", "A7390"], ["A4821", "A1184"], ["A7390", "A1184"], ["A1184", "F-77"], ["A4821", "W-14"], ["W-14", "F-77"]
];
