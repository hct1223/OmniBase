import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Globe, 
  BrainCircuit, 
  Workflow, 
  ShieldAlert, 
  Settings, 
  ScrollText,
  Activity,
  Zap,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Users,
  Search,
  Filter,
  ListFilter,
  MoreVertical,
  Plus,
  Trash2,
  Edit3,
  Lock,
  ChevronRight,
  History,
  CornerDownRight,
  ShieldCheck,
  Terminal,
  Database,
  BarChart3,
  PieChart as PieIcon,
  HardDrive,
  Power,
  RefreshCw,
  LogOut,
  Mail,
  UserPlus,
  Key,
  Shield,
  FileJson,
  DatabaseZap,
  Download,
  Link2,
  Fingerprint,
  Code2,
  X,
  RefreshCcw,
  Layers,
  LineChart as LineChartIcon,
  ShieldCheck as ShieldIcon,
  Boxes,
  MessageSquare,
  Library,
  Eye,
  Book,
  Building2,
  Server,
  MonitorPlay,
  Share2,
  Network,
  Cpu,
  Headphones,
  Info,
  ArrowRight
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Cell,
  Pie
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type AdminModule = 'overview' | 'governance' | 'crawler' | 'agents' | 'integration' | 'membership' | 'config' | 'audit';

interface AdminPortalViewProps {
  activeModule: AdminModule;
  onNavigate: (mod: AdminModule) => void;
}

const Card = ({ children, className, title, subtitle, extra }: { children: React.ReactNode, className?: string, title?: string, subtitle?: string, extra?: React.ReactNode }) => (
  <div className={cn("bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col", className)}>
    {(title || extra) && (
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
        <div>
          {title && <h3 className="text-sm font-bold text-slate-900">{title}</h3>}
          {subtitle && <p className="text-[10px] text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
        {extra && <div>{extra}</div>}
      </div>
    )}
    <div className="flex-1 p-6">
      {children}
    </div>
  </div>
);

const Badge = ({ children, variant = 'default', className }: { children: React.ReactNode, variant?: 'default' | 'success' | 'warning' | 'danger' | 'info', className?: string }) => {
  const styles = {
    default: "bg-slate-100 text-slate-600 border-slate-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-100",
    warning: "bg-amber-50 text-amber-700 border-amber-100",
    danger: "bg-red-50 text-red-700 border-red-100",
    info: "bg-blue-50 text-blue-700 border-blue-100"
  };
  return (
    <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border", styles[variant], className)}>
      {children}
    </span>
  );
};

// --- Module: Overview ---
const OverviewModule = ({ addNotification }: { addNotification: (m: string, t?: 'success' | 'info') => void }) => {
  const statsData = [
    { name: '05-14', value: 400, tokens: 2400 },
    { name: '05-15', value: 300, tokens: 1398 },
    { name: '05-16', value: 600, tokens: 9800 },
    { name: '05-17', value: 800, tokens: 3908 },
    { name: '05-18', value: 500, tokens: 4800 },
    { name: '05-19', value: 900, tokens: 3800 },
    { name: '05-20', value: 1200, tokens: 4300 },
  ];

  const systemSnapshots = [
    { label: "LLM Token 消耗", value: "3.2M", trend: "+14.2%", icon: Cpu, color: "blue", status: "Healthy" },
    { label: "全网采集吞吐", value: "128 GB", trend: "+8.4%", icon: Network, color: "indigo", status: "Active" },
    { label: "知识元碎片", value: "842,531", trend: "Dense", icon: Database, color: "emerald", status: "Optimized" },
    { label: "活跃智能体集群", value: "142", trend: "Optimal", icon: Zap, color: "amber", status: "Running" },
    { label: "API 响应延迟", value: "42ms", trend: "-2ms", icon: Activity, color: "rose", status: "Stable" },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">核心系统运行中枢</h1>
          <p className="text-slate-500 text-sm">全域 AI 情报引擎、分布式采集网格与知识主权运维监控</p>
        </div>
        <div className="flex gap-2">
           <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold border border-emerald-100">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              内核运行: Stable
           </div>
           <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold border border-slate-200">
              <Clock size={12} />
              最后更新: 12 秒前
           </div>
        </div>
      </header>

      {/* Global Data Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {systemSnapshots.map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-32 hover:border-blue-200 transition-all group">
            <div className="flex justify-between items-start">
              <div className={cn("p-2 rounded-xl transition-colors", `bg-${stat.color}-50 text-${stat.color}-600 group-hover:bg-${stat.color}-600 group-hover:text-white`)}>
                <stat.icon size={20} />
              </div>
              <Badge variant={stat.trend.includes('+') ? 'success' : stat.trend.includes('-') ? 'success' : 'default'} className="text-[9px] px-1.5">
                {stat.trend}
              </Badge>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                <span className="text-[9px] text-slate-400 font-medium">{stat.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2" title="系统吞吐与 Token 负载曲线" extra={<div className="flex gap-4">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500" /> <span className="text-[10px] text-slate-500">知识增量</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-indigo-300" /> <span className="text-[10px] text-slate-500">Token 负载</span></div>
        </div>}>
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statsData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.05}/>
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                <Area type="monotone" dataKey="tokens" stroke="#818cf8" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorTokens)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="分布式架构健康矩阵" extra={<Badge variant="info">Cluster: HK-01</Badge>}>
          <div className="space-y-6">
            {[
              { label: "采集引擎节点群 (Crawler)", value: 94, status: "Active", color: "emerald", info: "12/12 Online" },
              { label: "逻辑研判智能体 (Agents)", value: 88, status: "Optimal", color: "blue", info: "84 Tasks Ready" },
              { label: "业务接入中心 (Integration)", value: 76, status: "Normal", color: "indigo", info: "4 Channels Peak" },
              { label: "向量数据库负载 (Vector DB)", value: 42, status: "Stable", color: "amber", info: "42ms Latency" },
              { label: "审计合规网关 (Shield)", value: 100, status: "Locked", color: "slate", info: "Audit Fixed" },
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-end text-xs font-bold">
                  <div className="space-y-0.5">
                    <span className="text-slate-600 block">{item.label}</span>
                    <span className="text-[9px] text-slate-400 font-medium">{item.info}</span>
                  </div>
                  <span className={cn("px-1.5 py-0.5 rounded text-[9px]", `bg-${item.color}-50 text-${item.color}-600`)}>{item.status} ({item.value}%)</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full transition-all duration-1000", `bg-${item.color}-500`)} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="系统全链路关键事件" extra={<button onClick={() => addNotification("日志已归档", "info")} className="text-[10px] font-bold text-blue-600 hover:underline">查看审计</button>}>
          <div className="space-y-1">
            {[
              { time: "12:42", type: "Security", title: "IP 182.xx 尝试越权访问知识包", priority: "danger" },
              { time: "11:20", type: "Crawler", title: "节点 Node-04 完成全量政策对齐", priority: "success" },
              { time: "09:15", type: "System", title: "核心内核热升级至 3.8.4 成功", priority: "info" },
              { time: "08:44", type: "Agent", title: "智能体 '决策助手' 触发大规模辩论报告", priority: "warning" },
            ].map((task, i) => (
              <div key={i} className="py-3 px-2 flex items-center gap-4 hover:bg-slate-50 rounded-xl transition-all cursor-pointer group">
                <div className={cn(
                  "w-2 h-2 rounded-full shrink-0",
                  task.priority === 'danger' ? 'bg-red-500' : task.priority === 'success' ? 'bg-emerald-500' : task.priority === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                )} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-slate-300 group-hover:text-slate-400">{task.time}</span>
                    <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase">[{task.type}]</span>
                  </div>
                  <p className="text-xs font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors mt-0.5">{task.title}</p>
                </div>
                <ArrowRight size={14} className="text-slate-200 group-hover:text-slate-400 group-hover:translate-x-1 transition-all" />
              </div>
            ))}
          </div>
        </Card>

        <Card title="全域资源池分配" subtitle="实时效能矩阵">
          <div className="h-48 mt-2 flex items-center justify-center relative">
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                   <p className="text-[10px] font-black text-slate-400 uppercase">系统总负载</p>
                   <p className="text-3xl font-bold text-slate-900">74<span className="text-sm">%</span></p>
                </div>
             </div>
             <svg className="w-40 h-40 transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" 
                        strokeDasharray={440} strokeDashoffset={440 * (1 - 0.74)} className="text-blue-600 transition-all duration-1000" />
             </svg>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
             <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[9px] font-bold text-slate-400 mb-1 leading-none">计算力 (GPU/CPU)</p>
                <p className="text-sm font-bold text-slate-900">活跃 (88%)</p>
             </div>
             <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <p className="text-[9px] font-bold text-slate-400 mb-1 leading-none">存储器 (Vector/Hot)</p>
                <p className="text-sm font-bold text-slate-900">充足 (34%)</p>
             </div>
          </div>
        </Card>

        <Card className="bg-slate-900 border-none shadow-2xl shadow-slate-900/40 overflow-hidden relative" title="系统全局约束 & 版本策略">
          <div className="absolute -right-4 -bottom-4 text-white/5 opacity-20"><Shield size={120} /></div>
          <div className="space-y-4 text-white/80 relative z-10">
             <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md space-y-2">
                <p className="text-[11px] font-bold text-white flex items-center gap-2 underline decoration-blue-500 underline-offset-4">
                  <Fingerprint size={14} className="text-blue-400" /> 操作合规性申明
                </p>
                <p className="text-[10px] leading-relaxed text-slate-400">
                  当前环境已锁定。任何涉及“知识降级”或“冲突掩盖”的操作都将触发<b>自动全量审计并同步至链上</b>。
                </p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest pl-1">动态安全策略</p>
                  <ul className="space-y-2">
                    {[
                      "内核强制验证 (Kernel Signing) 已开启",
                      "全链路数据脱敏机制 v2.1 生效中",
                      "跨域访问尝试已阻断 (累计 1,242 次)",
                    ].map((msg, i) => (
                      <li key={i} className="flex items-center gap-3 text-[10px] bg-white/5 p-2 rounded-lg border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                        <span>{msg}</span>
                      </li>
                    ))}
                  </ul>
               </div>
               <div className="space-y-2">
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest pl-1">版本分发确权</p>
                  <ul className="space-y-2">
                    {[
                      "内核升级至 v3.8.4-stable",
                      "知识等级管控策略已生效",
                      "全链路追踪覆盖率提升至 100%",
                    ].map((msg, i) => (
                      <li key={i} className="flex items-center gap-3 text-[10px] bg-white/5 p-2 rounded-lg border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0" />
                        <span>{msg}</span>
                      </li>
                    ))}
                  </ul>
               </div>
             </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

// --- Module: Knowledge Governance ---
const GovernanceModule = ({ addNotification }: { addNotification: (m: string, t?: 'success' | 'info') => void }) => {
  const [activeSubTab, setActiveSubTab] = useState<'matrix' | 'explorer' | 'audit' | 'pipeline'>('matrix');
  const [searchQuery, setSearchQuery] = useState("");

  const knowledgeStats = [
    { label: "全量知识元", value: "842,531", sub: "+2.4k Today", color: "blue" },
    { label: "向量索引健康度", value: "99.8%", sub: "Optimal", color: "emerald" },
    { label: "逻辑冲突数", value: "24", sub: "Needs Audit", color: "rose" },
    { label: "知识新鲜度", value: "88", sub: "Score / 100", color: "amber" },
  ];

  const knowledgeEntries = [
    { id: 1, title: "2026 区域能源调度大纲", category: "政策法规", quality: 98, status: "已发布", time: "2h 前" },
    { id: 2, title: "新型储能系统安全标准 v2.0", category: "技术文档", quality: 92, status: "审核中", time: "5h 前" },
    { id: 3, title: "跨国干线物流成本波动分析", category: "情报研报", quality: 85, status: "已发布", time: "1d 前" },
    { id: 4, title: "原材料供应链压力测试模型", category: "算法逻辑", quality: 78, status: "待优化", time: "2d 前" },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <div className="p-1.5 bg-blue-600 rounded-lg text-white"><Library size={16} /></div>
             <h1 className="text-2xl font-bold text-slate-900 tracking-tight">知识治理中心</h1>
          </div>
          <p className="text-slate-500 text-sm font-medium">全域 AI 知识图谱、语义索引确权与质量生命周期管控</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-sm">
          {[
            { id: 'matrix', label: '语义全景', icon: LayoutDashboard },
            { id: 'explorer', label: '知识检索', icon: Search },
            { id: 'audit', label: '冲突与质量', icon: ShieldCheck },
            { id: 'pipeline', label: '加工流水线', icon: Workflow },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2",
                activeSubTab === tab.id ? "bg-white text-slate-900 shadow-md" : "text-slate-500 hover:text-slate-700"
              )}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {activeSubTab === 'matrix' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {knowledgeStats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:border-blue-200 transition-all group">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tighter">{stat.value}</h3>
                  <span className={cn("text-[9px] font-bold", `text-${stat.color}-600`)}>{stat.sub}</span>
                </div>
                <div className="h-1 w-full bg-slate-50 rounded-full mt-4 overflow-hidden">
                   <div className={cn("h-full rounded-full transition-all duration-1000", `bg-${stat.color}-500`)} style={{ width: '70%', transitionDelay: `${i * 100}ms` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <Card title="知识领域分布" subtitle="Semantic Category Density" className="lg:col-span-2">
                <div className="h-64 flex items-end justify-between gap-4 px-4 pt-8">
                  {[
                    { label: "政策法规", val: 88, color: "#3b82f6" },
                    { label: "技术研报", val: 65, color: "#818cf8" },
                    { label: "行业动态", val: 94, color: "#2dd4bf" },
                    { label: "竞争情报", val: 42, color: "#f59e0b" },
                    { label: "内部文档", val: 56, color: "#fb7185" },
                    { label: "实时数据", val: 78, color: "#6366f1" },
                  ].map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                      <div className="w-full relative flex flex-col justify-end">
                         <div 
                           className="w-full rounded-t-lg transition-all duration-700 group-hover:brightness-110" 
                           style={{ height: `${d.val}%`, backgroundColor: d.color }}
                         />
                         <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                           {d.val}%
                         </div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 whitespace-nowrap">{d.label}</span>
                    </div>
                  ))}
                </div>
             </Card>
             <Card title="索引健康矩阵" className="bg-slate-900 border-none text-white/90">
                <div className="space-y-6">
                   <div className="flex flex-col items-center py-4">
                      <div className="relative w-28 h-28 flex items-center justify-center">
                         <svg className="w-full h-full transform -rotate-90">
                            <circle cx="56" cy="56" r="50" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                            <circle cx="56" cy="56" r="50" stroke="currentColor" strokeWidth="8" fill="transparent" 
                                    strokeDasharray={314} strokeDashoffset={314 * (1 - 0.94)} className="text-emerald-400" />
                         </svg>
                         <div className="absolute flex flex-col items-center">
                            <span className="text-2xl font-black text-white">94</span>
                            <span className="text-[9px] uppercase font-bold text-emerald-400">Score</span>
                         </div>
                      </div>
                   </div>
                   <div className="space-y-3">
                      {[
                        { label: "Embedding 覆盖率", val: 100, status: "Secure" },
                        { label: "向量检索延迟 (p99)", val: 42, unit: "ms", status: "Optimal" },
                        { label: "数据孤岛识别率", val: 8, unit: "%", status: "Warning", color: "amber" },
                      ].map((m, i) => (
                        <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
                           <div>
                              <p className="text-[9px] font-bold text-slate-400 uppercase">{m.label}</p>
                              <p className="text-xs font-bold text-white">{m.val}{m.unit || '%'}</p>
                           </div>
                           <span className={cn("text-[9px] px-1.5 py-0.5 rounded font-black uppercase", m.color === 'amber' ? "bg-amber-500/20 text-amber-400" : "bg-emerald-500/20 text-emerald-400")}>{m.status}</span>
                        </div>
                      ))}
                   </div>
                </div>
             </Card>
          </div>
        </div>
      )}

      {activeSubTab === 'explorer' && (
        <Card className="p-0 overflow-hidden" title="全域知识库资源管理器">
           <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-2">
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <input 
                       type="text" 
                       placeholder="语义检索知识元..." 
                       value={searchQuery}
                       onChange={(e) => setSearchQuery(e.target.value)}
                       className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500/10 w-64 transition-all"
                    />
                 </div>
                 <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-2">
                   <Filter size={14} /> 筛选
                 </button>
              </div>
              <div className="flex gap-2">
                 <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-lg shadow-slate-900/10 active:scale-95 transition-all">
                   导出知识包
                 </button>
                 <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-600/10 active:scale-95 transition-all">
                   新建知识元
                 </button>
              </div>
           </div>
           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead>
                    <tr className="bg-slate-50/30 border-b border-slate-50">
                       <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">知识元标题 / 实体标识</th>
                       <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">类型领域</th>
                       <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">AI 质量评分</th>
                       <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">状态</th>
                       <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">时间</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-50">
                    {knowledgeEntries.map((e) => (
                       <tr key={e.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                          <td className="px-6 py-4">
                             <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                   <Book size={14} />
                                </div>
                                <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{e.title}</span>
                             </div>
                          </td>
                          <td className="px-6 py-4">
                             <Badge variant="info">{e.category}</Badge>
                          </td>
                          <td className="px-6 py-4 text-center">
                             <div className="flex items-center justify-center gap-2">
                                <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                   <div className={cn("h-full rounded-full", e.quality > 90 ? "bg-emerald-500" : e.quality > 80 ? "bg-blue-500" : "bg-amber-500")} style={{ width: `${e.quality}%` }} />
                                </div>
                                <span className="text-[10px] font-bold text-slate-400">{e.quality}</span>
                             </div>
                          </td>
                          <td className="px-6 py-4 text-center">
                             <Badge variant={e.status === '已发布' ? 'success' : e.status === '审核中' ? 'warning' : 'default'}>{e.status}</Badge>
                          </td>
                          <td className="px-6 py-4 text-right text-[10px] font-mono text-slate-400">{e.time}</td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </Card>
      )}

      {activeSubTab === 'audit' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2 space-y-6">
              <Card title="当前冲突裁决任务" extra={<Badge variant="danger">24 Critical Conflicts</Badge>}>
                 <div className="space-y-4 pt-2">
                    {[
                      { id: "CF-202", title: "电网调度协议版本冲突", desc: "来源 A 支持 110kV 强制，来源 B 标记为可选", severity: "high", time: "12m 前" },
                      { id: "CF-198", title: "原材料波动系数异常偏离", desc: "AI 预测值与外部研报 20% 偏差", severity: "medium", time: "2h 前" },
                    ].map((c, i) => (
                      <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all flex items-start gap-4 cursor-pointer group">
                         <div className={cn("p-2 rounded-xl", c.severity === 'high' ? "bg-red-50 text-red-500" : "bg-amber-50 text-amber-500")}>
                            <AlertCircle size={18} />
                         </div>
                         <div className="flex-1">
                            <div className="flex justify-between items-start">
                               <h5 className="text-xs font-bold text-slate-900">{c.title}</h5>
                               <span className="text-[9px] text-slate-400 uppercase font-bold">{c.id}</span>
                            </div>
                            <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">{c.desc}</p>
                            <div className="flex items-center gap-3 mt-3">
                               <button className="px-3 py-1 bg-slate-900 text-white rounded-lg text-[10px] font-bold">发起 AI 辩论</button>
                               <button className="px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-lg text-[10px] font-bold">人工强制对齐</button>
                               <span className="ml-auto text-[9px] font-mono text-slate-400">{c.time}</span>
                            </div>
                         </div>
                      </div>
                    ))}
                 </div>
              </Card>
              <Card title="知识质量雷达" subtitle="Knowledge Surface Analysis">
                 <div className="h-64 flex items-center justify-center relative">
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                       <ShieldAlert size={140} />
                    </div>
                    <div className="grid grid-cols-2 gap-8 relative z-10">
                       {[
                         { label: "逻辑一致性", score: 94, color: "emerald" },
                         { label: "信源权威度", score: 88, color: "blue" },
                         { label: "语义关联度", score: 76, color: "indigo" },
                         { label: "实效性指数", score: 62, color: "amber" },
                       ].map((r, i) => (
                         <div key={i} className="flex flex-col items-center">
                            <div className={cn("text-lg font-black", `text-${r.color}-600`)}>{r.score}</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase">{r.label}</div>
                            <div className="w-20 h-1 bg-slate-100 rounded-full mt-1">
                               <div className={cn("h-full rounded-full", `bg-${r.color}-500`)} style={{ width: `${r.score}%` }} />
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </Card>
           </div>
           
           <div className="space-y-6">
              <Card title="AI 自动修复流水线" className="bg-slate-900 border-none text-white">
                 <div className="space-y-6">
                    <p className="text-[10px] text-slate-400">已自动执行 1,240 次修复，成功率 98.2%</p>
                    <div className="space-y-4">
                       {[
                         { task: "补全缺失实体关联", progress: 85, status: "Processing" },
                         { task: "更新已过期信源", progress: 100, status: "Success" },
                         { task: "语义降重过滤", progress: 42, status: "Active" },
                       ].map((t, i) => (
                         <div key={i} className="space-y-1.5">
                            <div className="flex justify-between items-end text-[10px]">
                               <span className="font-bold">{t.task}</span>
                               <span className={cn(t.status === 'Success' ? "text-emerald-400" : "text-blue-400")}>{t.status}</span>
                            </div>
                            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                               <div className={cn("h-full transition-all duration-1000", t.status === 'Success' ? "bg-emerald-400" : "bg-blue-400")} style={{ width: `${t.progress}%` }} />
                            </div>
                         </div>
                       ))}
                    </div>
                    <button className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-600/30">
                      启动深度全量修复
                    </button>
                 </div>
              </Card>
              <Card title="治理黑名单配置">
                 <div className="space-y-3">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">禁止索引信源</p>
                    <div className="flex flex-wrap gap-2">
                       {['competitor-blog.com', 'leak-forum.net', 'social-media-noise'].map(b => (
                         <div key={b} className="px-2 py-1 bg-red-50 border border-red-100 rounded-lg text-[10px] font-bold text-red-600 flex items-center gap-1">
                           {b} <X size={10} className="cursor-pointer" />
                         </div>
                       ))}
                       <button className="w-6 h-6 rounded-lg border border-dashed border-slate-300 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-300 transition-all">
                         <Plus size={12} />
                       </button>
                    </div>
                 </div>
              </Card>
           </div>
        </div>
      )}

      {activeSubTab === 'pipeline' && (
        <div className="space-y-6">
           <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5"><Boxes size={240} /></div>
              <div className="relative z-10">
                 <div className="flex items-center gap-6 mb-8">
                    <div className="flex flex-col items-center">
                       <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-sm mb-2">
                          <Network size={24} />
                       </div>
                       <span className="text-[10px] font-bold text-slate-400">数据接入</span>
                    </div>
                    <ArrowRight className="text-slate-200 mt-[-20px]" size={16} />
                    <div className="flex flex-col items-center">
                       <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm mb-2 scale-110">
                          <BrainCircuit size={24} />
                       </div>
                       <span className="text-[10px] font-bold text-slate-400">AI 结构化</span>
                    </div>
                    <ArrowRight className="text-slate-200 mt-[-20px]" size={16} />
                    <div className="flex flex-col items-center">
                       <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-sm mb-2">
                          <DatabaseZap size={24} />
                       </div>
                       <span className="text-[10px] font-bold text-slate-400">向量化入库</span>
                    </div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      { label: "实时处理吞吐", val: "1.2 GB/h", trend: "+12%" },
                      { label: "AI 编译延迟", val: "840ms", trend: "-45ms" },
                      { label: "入库成功率", val: "99.98%", trend: "Stable" },
                    ].map((p, i) => (
                      <div key={i} className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                         <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{p.label}</p>
                         <h4 className="text-lg font-black text-slate-900">{p.val}</h4>
                         <p className="text-[10px] text-emerald-600 font-bold mt-1">{p.trend}</p>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
           
           <Card title="活跃加工队列" extra={<div className="flex items-center gap-2"><RefreshCcw size={12} className="animate-spin text-blue-500" /> <span className="text-[10px] font-bold text-slate-400">正在同步...</span></div>}>
              <div className="space-y-3">
                 {[
                   { task: "Crawler-Node-08: 地区能源网政策对齐", progress: 65, status: "Embedding", time: "Now" },
                   { task: "Bulk-Import: 2024 年度行业白皮书集", progress: 92, status: "Finalizing", time: "2s 前" },
                   { task: "ERP-Sync: 物资库存变动频率采集", progress: 12, status: "Text Extraction", time: "12s 前" },
                 ].map((q, i) => (
                   <div key={i} className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center justify-between hover:shadow-md transition-all">
                      <div className="flex items-center gap-4">
                         <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                         <div>
                            <p className="text-xs font-bold text-slate-900">{q.task}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{q.status} • {q.time}</p>
                         </div>
                      </div>
                      <div className="w-32 flex items-center gap-3">
                         <div className="flex-1 h-1 bg-slate-50 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-600" style={{ width: `${q.progress}%` }} />
                         </div>
                         <span className="text-[10px] font-mono font-bold text-slate-400">{q.progress}%</span>
                      </div>
                   </div>
                 ))}
              </div>
           </Card>
        </div>
      )}
    </div>
  );
};
// --- Module: Crawler Backend ---
const CrawlerModule = ({ addNotification }: { addNotification: (m: string, t?: 'success' | 'info') => void }) => {
  const [tasks, setTasks] = useState([
    { id: 1, name: "官方政策通报监控", url: "gov.cn/policy/*", freq: "实时", status: "运行中", count: 1242 },
    { id: 2, name: "主要招投标平台聚合", url: "bidding.com.cn", freq: "1h", status: "运行中", count: 892 },
    { id: 3, name: "能源舆情负面识别", url: "multi-source", freq: "30m", status: "警告", count: 4110 },
    { id: 4, name: "竞品周动态分析", url: "competitor-sites", freq: "每周", status: "暂停", count: 12 },
  ]);

  const [pendingItems, setPendingItems] = useState([
    { id: 1, title: "关于落实节水减排措施的第二批试点名单...", source: "Gov Policy", badge: "优质", time: "1h 前" },
    { id: 2, title: "2024 年区域电网调度平衡月度汇总...", source: "Grid Energy", badge: "内部", time: "3h 前" },
  ]);

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === '运行中' ? '暂停' : '运行中' } : t));
    addNotification("任务状态已更新");
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">全网爬虫后台运维</h1>
          <p className="text-slate-500 text-sm">分布式采集引擎监控、合规管控与数据审核中枢</p>
        </div>
        <button 
          onClick={() => addNotification("爬虫引擎集群已满，请先释放节点", "info")}
          className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-xl shadow-slate-900/10 active:scale-95 transition-all"
        >
          <Plus size={18} /> 新建爬虫任务
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
           <Card title="活跃任务集群管理" extra={<Badge variant="success">Node: 12 Active</Badge>}>
              <div className="space-y-4">
                 {tasks.map((task) => (
                   <div key={task.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all cursor-pointer group">
                      <div className="flex items-center gap-4">
                         <div className={cn(
                           "w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center transition-colors group-hover:bg-blue-600",
                           task.status === '暂停' ? "text-slate-300" : "text-slate-500 group-hover:text-white"
                         )}>
                            <Globe size={18} />
                         </div>
                         <div>
                            <p className="text-xs font-bold text-slate-900">{task.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">{task.url}</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-6">
                         <div className="text-right hidden sm:block">
                            <p className="text-[10px] font-bold text-slate-600">{task.count.toLocaleString()} 次抓取</p>
                            <p className="text-[9px] text-slate-400">频率: {task.freq}</p>
                         </div>
                         <Badge variant={task.status === '运行中' ? 'success' : task.status === '警告' ? 'warning' : 'default'}>{task.status}</Badge>
                         <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={(e) => { e.stopPropagation(); toggleTask(task.id); }} className="p-1.5 hover:bg-white rounded text-slate-400 hover:text-slate-900 transition-colors"><Power size={12} /></button>
                            <button onClick={(e) => { e.stopPropagation(); addNotification("打开任务设置", "info"); }} className="p-1.5 hover:bg-white rounded text-slate-400 hover:text-slate-900 transition-colors"><Settings size={12} /></button>
                         </div>
                      </div>
                   </div>
                 ))}
              </div>
           </Card>

           <Card title="爬虫内容预览与审核屏障" extra={<span className="text-[10px] text-slate-400">待处理素材: {pendingItems.length} 条</span>}>
              <div className="divide-y divide-slate-50">
                 {pendingItems.map((c) => (
                   <div key={c.id} className="py-4 flex items-center justify-between group">
                      <div className="flex-1 min-w-0 pr-4">
                         <h5 className="text-xs font-bold text-slate-900 truncate">{c.title}</h5>
                         <p className="text-[10px] text-slate-400 mt-0.5">{c.source} • {c.time}</p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                         <Badge variant={c.badge === '优质' ? 'success' : 'info'}>{c.badge}</Badge>
                         <button 
                          onClick={() => {
                            setPendingItems(prev => prev.filter(p => p.id !== c.id));
                            addNotification("内容通过审核并入库", "success");
                          }}
                          className="px-3 py-1 bg-slate-900 text-white rounded text-[10px] font-bold hover:bg-slate-800 transition-all active:scale-95"
                         >
                           通过入库
                         </button>
                         <button 
                          onClick={() => {
                            setPendingItems(prev => prev.filter(p => p.id !== c.id));
                            addNotification("内容已驳回", "info");
                          }}
                          className="px-3 py-1 bg-white border border-slate-200 text-slate-400 rounded text-[10px] font-bold hover:bg-slate-50 transition-all active:scale-95"
                         >
                           驳回
                         </button>
                      </div>
                   </div>
                 ))}
                 {pendingItems.length === 0 && (
                   <div className="py-12 text-center text-slate-400 text-xs italic">暂无待处理素材</div>
                 )}
              </div>
           </Card>
        </div>

        <div className="space-y-6">
           <Card title="合规黑白名单配置">
              <div className="space-y-6">
                 <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">白名单域名</p>
                    <div className="flex flex-wrap gap-2">
                       {['gov.cn', 'bjx.com.cn', 'industry-report.org'].map(d => (
                         <div key={d} className="px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-bold flex items-center gap-1">
                           {d} <X size={10} className="cursor-pointer" />
                         </div>
                       ))}
                       <button className="px-2 py-1 bg-slate-100 text-slate-400 rounded-lg text-[10px] font-bold border border-dashed border-slate-300">+</button>
                    </div>
                 </div>
                 <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">黑名单 & 敏感词过滤</p>
                    <div className="flex flex-wrap gap-2">
                       {['ads.network', 'competitor-blog'].map(d => (
                         <div key={d} className="px-2 py-1 bg-red-50 text-red-600 rounded-lg text-[10px] font-bold flex items-center gap-1">
                           {d} <X size={10} />
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
           </Card>

           <Card title="爬虫统计报表" className="bg-slate-50">
              <div className="space-y-4">
                 <div className="flex justify-between items-end">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">累计采集量</span>
                    <span className="text-xl font-black text-slate-900">12.8W+</span>
                 </div>
                 <div className="h-10">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[{v: 20}, {v: 45}, {v: 30}, {v: 60}, {v: 40}, {v: 70}, {v: 55}]}>
                        <Bar dataKey="v" fill="#cbd5e1" radius={[2, 2, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                 </div>
                 <div className="space-y-2 pt-2 border-t border-slate-200">
                    <div className="flex justify-between text-[10px]">
                       <span className="text-slate-500">有效入库率</span>
                       <span className="text-emerald-600 font-bold">84.2%</span>
                    </div>
                    <div className="flex justify-between text-[10px]">
                       <span className="text-slate-500">异常告警数</span>
                       <span className="text-red-500 font-bold">12 待查</span>
                    </div>
                 </div>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
};

// --- Module: AI Agent Platform ---
const AgentsModule = ({ addNotification }: { addNotification: (m: string, t?: 'success' | 'info') => void }) => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">智能体集群策略</h1>
          <p className="text-slate-500 text-sm">LLM 任务链编排、逻辑反射与智能路由状态中心</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => addNotification("正在全量热启动所有智能体节点...", "info")}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-xl shadow-blue-500/10 active:scale-95 transition-all"
          >
            <Zap size={18} /> 全量热启动
          </button>
          <button 
            onClick={() => addNotification("正在请求打开任务调度面板...", "info")}
            className="px-6 py-2.5 bg-slate-100 text-slate-600 rounded-xl text-sm font-bold flex items-center gap-2 border border-slate-200 hover:bg-slate-200 active:scale-95 transition-all"
          >
            <Clock size={18} /> 调度面板
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         <Card className="lg:col-span-3 p-0 overflow-hidden" title="智能体集群状态" extra={<input type="text" placeholder="搜索智能体..." className="px-3 py-1.5 border rounded-lg text-xs" />}>
            <div className="divide-y divide-slate-50">
               {[
                 { name: "政策监测专家", role: "合规巡检", success: "99.8%", status: "Active", perms: ["Read", "Update"] },
                 { name: "全域知识编译器", role: "迭代确权", success: "96.5%", status: "Busy", perms: ["*"] },
                 { name: "数据同步官", role: "外部集成", success: "100%", status: "Active", perms: ["Write"] },
                 { name: "研报生成引擎", role: "深度创作", success: "88.2%", status: "Idle", perms: ["Read"] },
               ].map((agent, i) => (
                 <div key={i} className="px-6 py-5 flex items-center justify-between hover:bg-slate-50/80 transition-all group">
                   <div className="flex items-center gap-5">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-all group-hover:scale-105",
                        agent.status === 'Busy' ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"
                      )}>
                         <BrainCircuit size={24} />
                      </div>
                      <div className="space-y-1">
                         <div className="flex items-center gap-2">
                            <h5 className="font-bold text-slate-900">{agent.name}</h5>
                            <Badge variant={agent.status === 'Active' ? 'success' : 'warning'}>{agent.status}</Badge>
                         </div>
                         <p className="text-[10px] text-slate-400 font-medium">应用范畴: {agent.role} • 成功率: {agent.success}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-8">
                      <div className="text-right flex flex-col gap-1 items-end">
                         <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none mb-1">权限管控</span>
                         <div className="flex gap-1">
                            {agent.perms.map(p => <span key={p} className="text-[9px] bg-slate-900 text-white px-1.5 py-0.5 rounded font-bold">{p}</span>)}
                         </div>
                      </div>
                      <div className="flex gap-2">
                         <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400" title="任务调度"><Clock size={16} /></button>
                         <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400" title="配置审计"><Shield size={16} /></button>
                         <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400" title="更多操纵"><MoreVertical size={16} /></button>
                      </div>
                   </div>
                 </div>
               ))}
            </div>
         </Card>

         <div className="space-y-6">
            <Card title="调度与资源监控" className="bg-slate-900 border-none">
               <div className="space-y-6 text-white/90">
                  <div className="space-y-2">
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">总体执行负荷</p>
                     <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: '65%' }} />
                     </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <p className="text-xs font-bold text-slate-400">进行中任务</p>
                        <p className="text-2xl font-black text-white">12</p>
                     </div>
                     <div>
                        <p className="text-xs font-bold text-slate-400">待触发序列</p>
                        <p className="text-2xl font-black text-white">45</p>
                     </div>
                  </div>
                  <button className="w-full py-3 border border-white/20 rounded-xl text-xs font-bold hover:bg-white/10 transition-all">打开任务调度面板</button>
               </div>
            </Card>

            <Card title="智能体模板库" subtitle="团队模板共享配置">
               <div className="space-y-3">
                  {['标准化合规巡检器', '文档逻辑重构引擎', '数据异动分析报表'].map(t => (
                    <div key={t} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between group cursor-pointer hover:border-blue-500 transition-all">
                       <span className="text-[11px] font-medium text-slate-700">{t}</span>
                       <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-500" />
                    </div>
                  ))}
                  <button className="w-full mt-2 py-2.5 text-[11px] font-bold text-blue-600 hover:underline">管理所有模板 (128)</button>
               </div>
            </Card>

            <Card title="操作审计流水" className="p-0 overflow-hidden">
               <div className="p-4 space-y-4">
                  {[
                    { agent: "政策专家", op: "更新词条 V2", time: "2m 前" },
                    { agent: "编译器", op: "确权冷冻", time: "15m 前" },
                  ].map((log, i) => (
                    <div key={i} className="flex gap-3 text-[10px]">
                       <div className="w-1 h-1 bg-emerald-500 rounded-full mt-1.5" />
                       <p className="text-slate-500 leading-tight">
                         <span className="font-bold text-slate-900">{log.agent}</span> 执行了 <span className="text-blue-600">{log.op}</span>
                         <br />
                         <span className="text-[8px] text-slate-400">{log.time}</span>
                       </p>
                    </div>
                  ))}
               </div>
            </Card>
         </div>
      </div>
    </div>
  );
};

// --- Module: Business Integration ---
const IntegrationModule = () => {
  const [activeTab, setActiveTab] = useState<'integration' | 'security' | 'operation' | 'lifecycle'>('integration');
  const [selectedProtocol, setSelectedProtocol] = useState<any>(null);
  const [isDocsOpen, setIsDocsOpen] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<'none' | 'success' | 'error'>('none');
  const [isConnectorOpen, setIsConnectorOpen] = useState(false);
  const [connectorConfig, setConnectorConfig] = useState({ name: '', type: 'API', endpoint: '', auth: '' });

  const handleTestConnection = () => {
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
      setTestResult(Math.random() > 0.3 ? 'success' : 'error');
    }, 2000);
  };

  const handleSaveConnector = () => {
    if (!connectorConfig.name) return;
    setIsConnectorOpen(false);
    setTestResult('none');
    // Mock save logic
  };

  const integrationProtocols = [
    { id: 'api', name: "标准化接口网关", type: "Restful/gRPC", desc: "统一 API 访问入口，支持身份校验、流量削峰与高并发调用。", status: "运行中", icon: Globe },
    { id: 'webhook', name: "Webhook 回调中心", type: "Event-Driven", desc: "实时订阅业务系统事件，零开发驱动智能体自动化流转。", status: "运行中", icon: Activity },
    { id: 'db', name: "数据库直连 (DB Native)", type: "Direct Sync", desc: "极速连接 ERP/CRM 底层库表，支持单向/双向增量同步。", status: "已配置", icon: Database },
  ];

  const systemMetrics = [
    { label: "CPU 利用率", value: "24.5%", trend: "stable", color: "blue" },
    { label: "内存占用", value: "6.2 GB", trend: "up", color: "purple" },
    { label: "网络吞吐", value: "842 Mbps", trend: "stable", color: "emerald" },
    { label: "告警事件", value: "0", trend: "stable", color: "slate" },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-20">
      <header className="flex items-center justify-between border-b border-slate-100 pb-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-xl shadow-slate-900/10">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">集成与运维中枢</h1>
            <p className="text-slate-500 text-sm">跨系统对接、全平台权限管控与安全运维基座</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Badge variant="success" className="px-3 py-1 flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            系统基座状态：安全运行中
          </Badge>
        </div>
      </header>

      <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl w-fit">
        {[
          { id: 'integration', label: '系统对接', icon: Layers },
          { id: 'security', label: '安全管控', icon: Lock },
          { id: 'operation', label: '运维监控', icon: LineChartIcon },
          { id: 'lifecycle', label: '更新迭代', icon: RefreshCcw },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all",
              activeTab === tab.id 
                ? "bg-white text-slate-900 shadow-sm" 
                : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
            )}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <main className="min-h-[500px]">
        {activeTab === 'integration' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Quick Connection Cards */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {integrationProtocols.map((protocol, i) => (
                <Card key={i} className="group hover:border-blue-500 transition-all border-slate-100">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <protocol.icon size={24} />
                    </div>
                    <Badge variant="success">{protocol.status}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2">
                      <h4 className="font-bold text-slate-900">{protocol.name}</h4>
                      <span className="text-[10px] text-blue-500 font-bold uppercase">{protocol.type}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{protocol.desc}</p>
                  </div>
                  <button 
                    onClick={() => {
                      setConnectorConfig({ name: '', type: protocol.id === 'api' ? 'API' : protocol.id === 'webhook' ? 'Webhook' : 'DB', endpoint: '', auth: '' });
                      setIsConnectorOpen(true);
                      setTestResult('none');
                    }}
                    className="w-full mt-6 py-2.5 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-900 hover:text-white transition-all active:scale-95"
                  >
                    配置连接参数
                  </button>
                </Card>
              ))}
            </section>

            {/* Business System Category Grid */}
            <Card className="bg-white border-slate-100 p-8">
              <div className="flex justify-between items-end mb-8">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">全品类业务系统快速适配</h3>
                  <p className="text-xs text-slate-500">内置标准化插件，选择系统类型即可完成单向同步或双向互通</p>
                </div>
                <button className="text-xs text-blue-600 font-bold hover:underline">查看对接指南</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {[
                  { name: "ERP 系统", systems: "SAP / Oracle / 用友", icon: Building2 },
                  { name: "CRM 系统", systems: "Salesforce / 纷享销客", icon: Users },
                  { name: "OA 协同", systems: "钉钉 / 企业微信 / 飞书", icon: MessageSquare },
                  { name: "MES 生产", systems: "各类工业协议 / SCADA", icon: Cpu },
                  { name: "政务系统", systems: "国标接口 / 行业专网", icon: ShieldCheck },
                  { name: "风控系统", systems: "反洗钱 / 信用评估", icon: ShieldAlert },
                  { name: "客服系统", systems: "呼叫中心 / 智能客服", icon: Headphones },
                ].map((cat, i) => (
                  <div key={i} className="flex flex-col items-center text-center p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all cursor-pointer group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors mb-3">
                      <cat.icon size={20} />
                    </div>
                    <p className="text-xs font-bold text-slate-900 mb-1">{cat.name}</p>
                    <p className="text-[9px] text-slate-400 leading-tight">{cat.systems}</p>
                  </div>
                ))}
              </div>
            </Card>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="p-8 bg-indigo-50 border-indigo-100 flex items-center gap-6">
                 <div className="w-20 h-20 bg-white rounded-3xl shadow-lg flex items-center justify-center text-indigo-600 shrink-0">
                    <Share2 size={36} />
                 </div>
                 <div className="space-y-2">
                    <h4 className="font-bold text-slate-900">能力分发与接口挂载</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      支持将 OmniBase 的决策能力、智能 Agent 以标准 API 或 SDK 形式反哺到已有业务系统，实现闭环。
                    </p>
                    <div className="flex gap-2 pt-2">
                       <Badge variant="info">能力反哺</Badge>
                       <Badge variant="info">JS Bridge</Badge>
                    </div>
                 </div>
              </Card>

              <Card className="p-8 bg-slate-50 border-slate-200 flex flex-col justify-center">
                 <div className="flex items-center gap-4 mb-4">
                    <div className="p-2 bg-slate-900 text-white rounded-lg"><Terminal size={16} /></div>
                    <span className="text-sm font-bold text-slate-900">对接状态概览</span>
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[11px]">
                       <span className="text-slate-500">已激活系统数量</span>
                       <span className="font-mono text-slate-900">12 / 128</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                       <div className="h-full bg-slate-900" style={{ width: '15%' }} />
                    </div>
                 </div>
              </Card>
            </section>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-sm font-black text-slate-900 border-l-4 border-blue-500 pl-3 uppercase tracking-widest">细粒度角色权限分配 (RBAC)</h3>
                  <button className="text-xs text-blue-600 font-bold hover:underline">新增角色定义</button>
                </div>
                <div className="space-y-3">
                  {[
                    { role: "超级管理员", scope: "全模块", users: 2, permissions: ["*"] },
                    { role: "安全运维员", scope: "集成与监控", users: 5, permissions: ["deploy", "monitor", "audit"] },
                    { role: "业务专家", scope: "知识库与智能体", users: 24, permissions: ["wiki_read", "agent_edit"] },
                    { role: "普通员工", scope: "智能对话", users: 450, permissions: ["chat_read"] },
                  ].map((role, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs">{role.role[0]}</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{role.role}</p>
                          <p className="text-[10px] text-slate-400">管控范畴：{role.scope}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-xs font-bold text-slate-600">{role.users} 位用户</p>
                          <p className="text-[9px] text-slate-400 capitalize">{role.permissions.join(' / ')}</p>
                        </div>
                        <ChevronRight size={16} className="text-slate-300" />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="grid grid-cols-2 gap-6">
                <Card className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldAlert size={18} className="text-amber-500" />
                    <h4 className="text-sm font-bold text-slate-900">安全风控策略</h4>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between py-2 border-b border-slate-50">
                      <span className="text-xs text-slate-600 font-medium">敏感信息屏蔽 (DLP)</span>
                      <div className="w-8 h-4 bg-blue-600 rounded-full relative"><div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full" /></div>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-slate-50">
                      <span className="text-xs text-slate-600 font-medium">异地登录拦截</span>
                      <div className="w-8 h-4 bg-blue-600 rounded-full relative"><div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full" /></div>
                    </div>
                  </div>
                </Card>
                <Card className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <ScrollText size={18} className="text-slate-500" />
                    <h4 className="text-sm font-bold text-slate-900">操作审计中心</h4>
                  </div>
                  <p className="text-xs text-slate-500">已完整记录过去 90 天共 1.2w 条全周期操作日志。</p>
                  <button className="w-full py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800">导出年度审计报告</button>
                </Card>
              </div>
            </div>

            <Card className="bg-slate-50 border-none flex flex-col items-center justify-center text-center space-y-6 p-8">
               <div className="w-20 h-20 bg-white shadow-xl rounded-3xl flex items-center justify-center text-blue-600 border border-slate-100">
                 <Lock size={36} />
               </div>
               <div className="space-y-2">
                 <h4 className="text-lg font-bold text-slate-900">企业级 IAM 体系</h4>
                 <p className="text-sm text-slate-500 leading-relaxed">对接企业内部 LDAP / SSO 身份认证，实现一站式账号同步与权限预解。支持按照总行、分级、端点的全方位颗粒度管控。</p>
               </div>
               <button className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-blue-600/20">配置 SSO 同步</button>
            </Card>
          </div>
        )}

        {activeTab === 'operation' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
               {systemMetrics.map((m, i) => (
                 <Card key={i}>
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">{m.label}</p>
                    <div className="flex items-baseline gap-3">
                      <p className="text-3xl font-bold text-slate-900">{m.value}</p>
                      <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded", m.trend === 'up' ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600")}>
                        {m.trend === 'up' ? '▲ High' : '● Normal'}
                      </span>
                    </div>
                 </Card>
               ))}
            </div>

            <Card className="p-0 overflow-hidden">
               <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex justify-between items-center">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <Terminal size={18} className="text-slate-400" /> 实时异常告警与审计流水
                  </h3>
                  <div className="flex gap-2">
                    <Badge variant="default">全部</Badge>
                    <Badge variant="info">监控告警</Badge>
                  </div>
               </div>
               <div className="divide-y divide-slate-100">
                  {[
                    { time: "10:24:51", type: "Security", msg: "检测到非法请求拦截：IP 182.xx.xx.201", severity: "warning" },
                    { time: "10:15:20", type: "Monitor", msg: "向量数据库内存占用率超过 80% 阈值", severity: "info" },
                    { time: "09:42:11", type: "Integration", msg: "ERP 接口调用延迟恢复正常 (平均 45ms)", severity: "success" },
                    { time: "09:00:00", type: "Audit", msg: "定时全量数据索引对齐任务执行完毕", severity: "success" },
                  ].map((log, i) => (
                    <div key={i} className="px-6 py-4 flex items-center gap-6 hover:bg-slate-50 transition-colors">
                      <span className="font-mono text-xs text-slate-400">{log.time}</span>
                      <Badge variant={log.severity === 'warning' ? 'warning' : log.severity === 'info' ? 'info' : 'success' as any}>{log.type}</Badge>
                      <span className="text-sm font-medium text-slate-700 flex-1">{log.msg}</span>
                      <button className="text-[10px] font-bold text-blue-600 hover:underline">详情</button>
                    </div>
                  ))}
               </div>
            </Card>
          </div>
        )}

        {activeTab === 'lifecycle' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <Card className="space-y-8">
              <div>
                <h3 className="text-sm font-black text-slate-900 border-l-4 border-blue-500 pl-3 uppercase tracking-widest mb-1">版本迭代与治理</h3>
                <p className="text-xs text-slate-500 pl-4">管控 OmniBase 系统基座与各业务智能体的生命周期</p>
              </div>
              <div className="space-y-6">
                <div className="p-5 bg-blue-50 border border-blue-100 rounded-2xl">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h5 className="font-bold text-blue-900">当前基座版本</h5>
                      <p className="text-2xl font-black text-blue-600">v3.8.4-stable</p>
                    </div>
                    <Badge variant="success">最新</Badge>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-blue-700/70 leading-relaxed font-medium">本次更新强化了向量检索的多轮召回精度，并适配了新版标准治理协议 v4.2.0。</p>
                    <button className="text-xs font-bold text-blue-600 hover:underline">查看发行记录 (ChangeLog)</button>
                  </div>
                </div>

                <div className="space-y-4">
                   <h5 className="text-sm font-bold text-slate-900">待发布预研路径</h5>
                   <div className="space-y-3">
                      {[
                        { name: "灰度发布：智能体复杂逻辑自闭环补全", progress: 65 },
                        { name: "行业专用知识包 (制造业 2026)", progress: 100 },
                      ].map((item, i) => (
                        <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex justify-between text-xs mb-2">
                            <span className="font-bold text-slate-700">{item.name}</span>
                            <span className="text-slate-400">{item.progress}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-slate-900 rounded-full" style={{ width: `${item.progress}%` }} />
                          </div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </Card>

            <div className="space-y-6">
              <Card className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-slate-100 text-slate-900 rounded-xl"><Settings size={20} /></div>
                  <h4 className="font-bold text-slate-900">灰度发布策略控制</h4>
                </div>
                <div className="space-y-4">
                  <p className="text-xs text-slate-500 leading-relaxed">定义新功能在企业内部的推行路径：</p>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                      <input type="radio" name="gray" defaultChecked className="text-blue-600 focus:ring-blue-500" />
                      <div className="flex-1">
                        <p className="text-xs font-bold">白名单测试 (内部 IT 域)</p>
                        <p className="text-[10px] text-slate-400">仅限 developer 角色可见</p>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                      <input type="radio" name="gray" className="text-blue-600 focus:ring-blue-500" />
                      <div className="flex-1">
                        <p className="text-xs font-bold">20% 流量随机灰度</p>
                        <p className="text-[10px] text-slate-400">面向全量业务用户随机抽样</p>
                      </div>
                    </label>
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-50 border-none flex items-center justify-between shrink-0">
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900">自定义参数模板</h4>
                  <p className="text-xs text-slate-500">适配全行业个性化落地需求</p>
                </div>
                <button className="p-3 bg-white shadow-sm border border-slate-200 rounded-xl hover:bg-slate-100 transition-all">
                  <ChevronRight size={20} className="text-slate-400" />
                </button>
              </Card>
            </div>
          </div>
        )}
      </main>

      <AnimatePresence mode="popLayout">
        {/* System Connector Modal */}
        {isConnectorOpen && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsConnectorOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-slate-900 text-white rounded-2xl"><Workflow size={24} /></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">配置新业务系统连接</h3>
                    <p className="text-xs text-slate-500 mt-0.5">快速接入企业现有异构业务系统与数据资源</p>
                  </div>
                </div>
                <button onClick={() => setIsConnectorOpen(false)} className="p-2 hover:bg-slate-200 rounded-xl text-slate-400 transition-colors"><X size={20} /></button>
              </div>

              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">连接名称</label>
                    <input 
                      value={connectorConfig.name}
                      onChange={e => setConnectorConfig({...connectorConfig, name: e.target.value})}
                      placeholder="例如: 财务 ERP 生产库" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">连接类型</label>
                    <select 
                      value={connectorConfig.type}
                      onChange={e => setConnectorConfig({...connectorConfig, type: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-medium appearance-none"
                    >
                      <option>API</option>
                      <option>Webhook</option>
                      <option>DB</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
                    {connectorConfig.type === 'DB' ? '数据库连接字符串 (Connection String)' : '连接终点 (Endpoint URL)'}
                  </label>
                  <input 
                    value={connectorConfig.endpoint}
                    onChange={e => setConnectorConfig({...connectorConfig, endpoint: e.target.value})}
                    placeholder={connectorConfig.type === 'DB' ? 'jdbc:mysql://host:port/db' : 'https://api.yourdomain.com/v1'} 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">鉴权凭证 (Auth Token / Key)</label>
                  <textarea 
                    value={connectorConfig.auth}
                    onChange={e => setConnectorConfig({...connectorConfig, auth: e.target.value})}
                    rows={2}
                    placeholder="输入鉴权用的 API Key 或加密凭证..." 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all resize-none"
                  />
                </div>

                {testResult !== 'none' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className={cn("p-4 rounded-2xl flex items-center gap-3", testResult === 'success' ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700")}
                  >
                    {testResult === 'success' ? <ShieldCheck size={20} /> : <ShieldAlert size={20} />}
                    <div className="flex-1">
                      <p className="text-xs font-bold">{testResult === 'success' ? '连接测试通过' : '连接测试失败'}</p>
                      <p className="text-[10px] opacity-80">{testResult === 'success' ? '系统已准备好接收该数据源的流入。' : '请检查 Endpoint 连通性或 Auth 凭证是否有效。'}</p>
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-4">
                <button 
                  onClick={handleTestConnection}
                  disabled={isTesting}
                  className="px-6 py-2.5 text-slate-600 font-bold text-sm bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {isTesting ? <Activity size={16} className="animate-spin" /> : <RefreshCcw size={16} />}
                  测试连通性
                </button>
                <button 
                  onClick={handleSaveConnector}
                  disabled={testResult !== 'success'}
                  className="px-8 py-2.5 bg-slate-900 text-white font-bold text-sm rounded-xl shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all disabled:opacity-30 disabled:shadow-none"
                >
                  保存并启用
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {isDocsOpen && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsDocsOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[80vh]"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-600 text-white rounded-2xl"><Book size={24} /></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">企业级集成开发手册</h3>
                    <p className="text-xs text-slate-500 mt-0.5">标准协议接口规范与安全对接指南</p>
                  </div>
                </div>
                <button onClick={() => setIsDocsOpen(false)} className="p-2 hover:bg-slate-200 rounded-xl text-slate-400 transition-colors"><X size={20} /></button>
              </div>

              <div className="flex-1 flex overflow-hidden">
                <div className="w-64 bg-slate-50 p-6 space-y-6 overflow-y-auto">
                  {['起步指南', 'API 参考', '安全合规'].map(sec => (
                    <div key={sec} className="space-y-3">
                      <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">{sec}</h5>
                    </div>
                  ))}
                </div>

                <div className="flex-1 p-10 overflow-y-auto bg-white custom-scrollbar space-y-8">
                  <div className="space-y-4">
                    <h1 className="text-3xl font-bold text-slate-900">鉴权流程设计</h1>
                    <p className="text-slate-500 leading-relaxed text-sm">所有外部系统请求需通过 OmniBase API Gateway，采用双向 TLS 与 Bearer Token 鉴权模式。</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Module: Membership & Permissions ---
const MembershipModule = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">团队成员与权限管理</h1>
          <p className="text-slate-500 text-sm">RBAC 细粒度权限控制、账号同步与行为审计黑核</p>
        </div>
        <div className="flex gap-3">
           <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm">批量导入</button>
           <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-xl shadow-slate-900/10 flex items-center gap-2">
             <UserPlus size={18} /> 新增成员账号
           </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         <div className="lg:col-span-3 space-y-6">
            <Card title="成员账号矩阵" extra={<div className="flex gap-2">
               <select className="text-xs border rounded-lg px-2 py-1"><option>全部分组</option></select>
               <input type="text" placeholder="快速定位..." className="text-xs border rounded-lg px-3 py-1" />
            </div>}>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead>
                       <tr className="bg-slate-50 border-b border-slate-100">
                          <th className="px-6 py-4 text-xs font-bold text-slate-900">用户名 / 邮箱</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-900">角色分组</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-900">全流程审计数</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-900 text-right">账号状态</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                       {[
                         { name: "张明 (金融组)", email: "zhang@omnibase.ai", role: "知识审核员", count: "1,242", status: "Active" },
                         { name: "李华 (运维组)", email: "li@omnibase.ai", role: "安全运维专家", count: "3,110", status: "Active" },
                         { name: "王伟 (管理员)", email: "admin@omnibase.ai", role: "超级管理员", count: "542", status: "Active" },
                         { name: "陈静 (业务端)", email: "chen@omnibase.ai", role: "普通录入者", count: "89", status: "Disabled" },
                       ].map((user, i) => (
                         <tr key={i} className="hover:bg-slate-50/50 transition-all cursor-pointer group">
                            <td className="px-6 py-4">
                               <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    {user.name.charAt(0)}
                                  </div>
                                  <div>
                                     <p className="text-xs font-bold text-slate-900">{user.name}</p>
                                     <p className="text-[10px] text-slate-400 font-mono">{user.email}</p>
                                  </div>
                               </div>
                            </td>
                            <td className="px-6 py-4">
                               <Badge variant="info">{user.role}</Badge>
                            </td>
                            <td className="px-6 py-4 text-xs font-mono text-slate-500">{user.count} 项纪录</td>
                            <td className="px-6 py-4 text-right">
                               <div className="flex items-center justify-end gap-3">
                                  <span className={cn("inline-block w-1.5 h-1.5 rounded-full", user.status === 'Active' ? "bg-emerald-500" : "bg-slate-300")} />
                                  <span className="text-[10px] font-bold text-slate-600">{user.status}</span>
                                  <button className="p-1.5 hover:bg-slate-100 rounded text-slate-300"><MoreVertical size={14} /></button>
                               </div>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
               </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Card title="精细化角色定义 (RBAC)" extra={<button className="text-[11px] font-bold text-blue-600 hover:underline">新增角色</button>}>
                  <div className="space-y-4">
                     {[
                       { role: "录入员", perms: "仅发起草稿, 查看公开资产" },
                       { role: "审核员", perms: "草稿转迭代, 发起裁决, 批量同步" },
                       { role: "确权专家", perms: "定稿/冻结, 强制覆盖版本, 导出归档" },
                       { role: "运维专家", perms: "所有后台管控功能, 系统配置修改" },
                     ].map((r, i) => (
                       <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between group hover:border-blue-200 transition-all">
                          <div className="flex-1">
                             <p className="text-xs font-bold text-slate-900">{r.role}</p>
                             <p className="text-[10px] text-slate-500 mt-0.5">{r.perms}</p>
                          </div>
                          <Edit3 size={14} className="text-slate-300 cursor-pointer hover:text-blue-500" />
                       </div>
                     ))}
                  </div>
               </Card>
               <Card title="权限分组管理" className="bg-slate-50">
                  <div className="space-y-3">
                     {[
                       { group: "核心治理部", scope: "全域知识, 系统设置" },
                       { group: "华东分行业务端", scope: "仅限分行专有知识域" },
                       { group: "IT 运维实验室", scope: "仅管爬虫, 智能体, 不管知识" },
                     ].map((g, i) => (
                       <div key={i} className="p-4 bg-white rounded-xl border border-slate-200 space-y-2">
                          <div className="flex justify-between items-center">
                             <p className="text-[11px] font-black text-slate-900 uppercase tracking-widest">{g.group}</p>
                             <Users size={14} className="text-slate-400" />
                          </div>
                          <p className="text-[10px] text-slate-500 font-medium">管控范畴：{g.scope}</p>
                       </div>
                     ))}
                  </div>
               </Card>
            </div>
         </div>

         <div className="space-y-6">
            <Card className="bg-slate-900 border-none" title="个人行为安全审计" extra={<Activity className="text-amber-400" size={18} />}>
               <div className="space-y-6 text-white/90">
                  <p className="text-[10px] leading-relaxed">实时监控并记录各成员对知识资产、爬虫规则、智能体配置的所有变更行踪。触发预警线将自动挂起账号。</p>
                  <div className="space-y-4">
                     {[
                       { user: "张明", op: "批量删除 14 条草稿", time: "1m前", risk: "Low" },
                       { user: "李华", op: "修改系统 API 密钥", time: "10m前", risk: "Medium" },
                       { user: "王伟", op: "导出全量审计 PDF", time: "30m前", risk: "Low" },
                     ].map((it, i) => (
                       <div key={i} className="flex gap-3 text-[10px] items-start border-l border-white/10 pl-3">
                          <div className="flex-1">
                             <p className="font-bold text-white mb-0.5">{it.user} <span className="text-[8px] font-normal text-white/40 ml-2">{it.time}</span></p>
                             <p className="text-white/60">{it.op}</p>
                          </div>
                          <span className={cn("text-[8px] font-black uppercase px-1 rounded", it.risk === 'Medium' ? "bg-amber-500/20 text-amber-500" : "bg-white/10 text-white/40")}>{it.risk}</span>
                       </div>
                     ))}
                  </div>
                  <button className="w-full py-3 bg-white/10 rounded-xl text-xs font-bold hover:bg-white/20 transition-all">进入完整行为审计台</button>
               </div>
            </Card>

            <Card className="bg-slate-50 text-center space-y-4">
               <div className="w-16 h-16 bg-white rounded-3xl mx-auto flex items-center justify-center text-slate-400 border border-slate-100 shadow-sm"><Key size={24} /></div>
               <div>
                  <h5 className="text-sm font-bold text-slate-900">SSO 身份同步</h5>
                  <p className="text-[10px] text-slate-400 leading-relaxed max-w-[200px] mx-auto mt-1">支持与企业 LDAP / Active Directory 同步。一键映射全域行政架构。</p>
               </div>
               <button className="px-6 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold active:scale-95 transition-all">配置企业 SSO</button>
            </Card>
         </div>
      </div>
    </div>
  );
};

// --- Module: Global Configuration ---
const GlobalConfigModule = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <header>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">全局参数与规则配置</h1>
        <p className="text-slate-500 text-sm">定义 LLM 推理精度、知识迭代阈值及系统全局开关</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <Card title="LLM 模型推理控制 (Core Engine)" extra={<Badge variant="success">Engine: V3.8.4-Stable</Badge>}>
            <div className="space-y-8 py-4">
               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                     <p className="text-xs font-bold text-slate-900 uppercase">推理温度系数 (Temperature)</p>
                     <span className="text-xs font-mono font-black text-blue-600">0.2</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full relative group">
                     <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-blue-600 rounded-full cursor-pointer shadow-md shadow-blue-600/20" />
                     <div className="h-full bg-blue-600 rounded-full" style={{ width: '20%' }} />
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium italic">目前处于“政务/严谨”模式：低温度系确保生成的知识资产具备极高的事实准确性与确定性。</p>
               </div>

               <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">清洗强度</label>
                     <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold"><option>极致 (去冗余, 结构化优先)</option></select>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">单次最大生成长度</label>
                     <input type="text" value="4,096 tokens" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold font-mono" readOnly />
                  </div>
               </div>

               <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                     <div className="p-2 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-600/20"><RefreshCw size={18} /></div>
                     <div>
                       <p className="text-xs font-bold text-blue-900">核心模型：Gemini 1.5 Pro</p>
                       <p className="text-[10px] text-blue-600/70 font-medium">支持 100W+ 上下文，适配深度语义分析</p>
                     </div>
                  </div>
                  <button className="px-4 py-2 bg-white border border-blue-200 text-blue-600 rounded-lg text-[10px] font-bold hover:bg-blue-600 hover:text-white transition-all">切换模型</button>
               </div>
            </div>
         </Card>

         <div className="space-y-6">
            <Card title="知识迭代与治理规则">
               <div className="space-y-6 py-2">
                  <div className="flex items-center justify-between group">
                     <div>
                        <p className="text-xs font-bold text-slate-900">自定义 AI 更新阈值</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">置信度高于此值时自动纳入预迭代列表</p>
                     </div>
                     <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">0.85</span>
                  </div>
                  <div className="flex items-center justify-between group">
                     <div>
                        <p className="text-xs font-bold text-slate-900">冲突判定标准</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">当两个不同来源语义偏差超过 30% 时触发辩论机制</p>
                     </div>
                     <Badge variant="info">Strict-Level</Badge>
                  </div>
                  <div className="flex items-center justify-between group">
                     <div>
                        <p className="text-xs font-bold text-slate-900">知识过期识别规则</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">针对政策类、数据类条目，默认 90 天执行一次有效性重估</p>
                     </div>
                     <Badge variant="warning">90d / Auto</Badge>
                  </div>
               </div>
            </Card>

            <Card title="存储、备份与日志留存">
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col justify-between h-32">
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">存储容量监控</p>
                     <div className="space-y-2">
                        <div className="flex justify-between items-baseline">
                          <span className="text-lg font-black text-slate-900">12 / 100 GB</span>
                          <span className="text-[9px] text-slate-400">12% Used</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                           <div className="h-full bg-blue-600" style={{ width: '12%' }} />
                        </div>
                     </div>
                  </div>
                  <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-col justify-between h-32 relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-4 opacity-10"><Database size={48} /></div>
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">自动备份开关</p>
                     <div className="space-y-1">
                        <p className="text-xs font-bold">每日凌晨 03:00</p>
                        <p className="text-[9px] text-slate-400">保留最近 30 个版本快照</p>
                     </div>
                     <div className="flex gap-2">
                        <button className="px-2 py-1 bg-white/10 rounded text-[9px] font-bold text-white/60 hover:bg-white/20 transition-all">手动触发</button>
                     </div>
                  </div>
               </div>
            </Card>
         </div>

         <Card className="lg:col-span-2" title="系统全局核心开关 (Console Switch)">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-4">
               {[
                 { label: "AI 自治总开关", desc: "管控 AI 自动结构化与迭代能力", active: true },
                 { label: "全网爬虫总开关", desc: "所有外部采集节点的统一物理阻断", active: true },
                 { label: "智能体总集群开关", desc: "所有自定义 Agent 的任务执行限制", active: true },
                 { label: "外部对接总开关", desc: "所有第三方 API 访问的全局出口管控", active: true },
               ].map((sw, i) => (
                 <div key={i} className="p-5 bg-white border border-slate-100 rounded-2xl hover:border-blue-500 transition-all shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                       <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-all", sw.active ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400")}>
                          <Power size={18} />
                       </div>
                       <div className={cn("w-10 h-5 rounded-full relative cursor-pointer", sw.active ? "bg-emerald-500" : "bg-slate-200")}>
                          <div className={cn("absolute top-1 w-3 h-3 bg-white rounded-full transition-all", sw.active ? "left-6" : "left-1")} />
                       </div>
                    </div>
                    <p className="text-xs font-black text-slate-900 group-hover:text-blue-600 transition-colors">{sw.label}</p>
                    <p className="text-[10px] text-slate-500 leading-relaxed mt-1">{sw.desc}</p>
                 </div>
               ))}
            </div>
         </Card>
      </div>
    </div>
  );
};

// --- Module: Security & Audit ---
const SecurityAuditModule = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">安全审计与全链路运维</h1>
          <p className="text-slate-500 text-sm">全栈操作流痕、敏感数据管控与异常风险告警中枢</p>
        </div>
        <div className="flex gap-3">
           <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-slate-50 transition-all">
             <Download size={18} /> 导出年度审计报告
           </button>
           <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-xl shadow-slate-900/10 active:scale-95 transition-all">导出最近 30 日全量日志</button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         <Card className="lg:col-span-3 p-0 overflow-hidden" title="全链路操作审计流水" extra={<div className="flex gap-2">
            <Badge variant="info">全选</Badge>
            <Badge variant="default">AI 操作</Badge>
            <Badge variant="default">成员操纵</Badge>
         </div>}>
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                     <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-center">风险项</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-900">具体审计事件详情</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-900">执行者 / SID</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-900 text-right">时间戳 (UTC)</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 font-mono text-[11px]">
                     {[
                       { risk: "Low", msg: "用户-Admin 修改了全局温度系数 0.1 -> 0.2", who: "AD-0301", time: "2026-05-20 06:42:11" },
                       { risk: "Medium", msg: "Agent-Compiler 删除了过期词条 #891 (自动化维护)", who: "SYS-COMP", time: "2026-05-20 06:35:44" },
                       { risk: "High", msg: "检测到来自 IP 182.xx... 的非法 API 对接尝试 (已拦截)", who: "GW-WAF", time: "2026-05-20 06:15:20" },
                       { risk: "Low", msg: "数据同步频道 #CRM 自动启动定时增量全同步", who: "DATA-SYNC", time: "2026-05-20 06:00:00" },
                     ].map((log, i) => (
                       <tr key={i} className="hover:bg-slate-50/50 transition-all cursor-pointer">
                          <td className="px-6 py-4 text-center">
                            <span className={cn(
                              "w-2 h-2 rounded-full inline-block",
                              log.risk === 'High' ? "bg-red-500 animate-pulse" : log.risk === 'Medium' ? "bg-amber-400" : "bg-emerald-400"
                            )} />
                          </td>
                          <td className="px-6 py-4 text-slate-900 font-bold">{log.msg}</td>
                          <td className="px-6 py-4 text-slate-400">{log.who}</td>
                          <td className="px-6 py-4 text-right text-slate-400">{log.time}</td>
                       </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </Card>

         <div className="space-y-6">
            <Card title="异常告警中心 (Active Alarms)" className="bg-red-50/30 border-red-100">
               <div className="space-y-4">
                  {[
                    { type: "任务失败", msg: "全网爬虫 Node-03 发生 403 物理降权告警", level: "Danger" },
                    { type: "接口异常", msg: "CRM 同步通道连续 3 次连接超时", level: "Warning" },
                    { type: "知识冲突", msg: "区域电网模块短时间爆发 12 处严重冲突", level: "Warning" },
                  ].map((al, i) => (
                    <div key={i} className={cn(
                      "p-3 rounded-xl border flex flex-col gap-1.5 transition-all hover:scale-[1.02] cursor-pointer shadow-sm",
                      al.level === 'Danger' ? "bg-white border-red-200" : "bg-white border-amber-200"
                    )}>
                       <div className="flex justify-between items-center">
                          <Badge variant={al.level === 'Danger' ? 'danger' : 'warning'}>{al.type}</Badge>
                          <Clock size={10} className="text-slate-300" />
                       </div>
                       <p className="text-[10px] font-bold text-slate-900 leading-relaxed">{al.msg}</p>
                    </div>
                  ))}
                  <button className="w-full py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:shadow-lg transition-all">进入异常决策面板</button>
               </div>
            </Card>

            <Card title="数据安全管控" subtitle="屏蔽敏感、违规与涉密信息">
               <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl space-y-2">
                     <p className="text-[11px] font-black text-emerald-800 flex items-center gap-2"><ShieldCheck size={14} /> 敏感数据脱敏 (DLP)</p>
                     <p className="text-[9px] text-emerald-600 leading-relaxed">系统已自动识别并脱敏处理包含财务明细、个人隐私 (PII) 等共 4.2w 条信息节点。</p>
                  </div>
                  <div className="space-y-2">
                     <div className="flex justify-between items-center py-2 border-b border-slate-50">
                        <span className="text-xs font-medium text-slate-600">禁止涉密内容入库</span>
                        <Badge variant="success">Active</Badge>
                     </div>
                     <div className="flex justify-between items-center py-2 border-b border-slate-50">
                        <span className="text-xs font-medium text-slate-600">违规内容 AI 检测</span>
                        <Badge variant="success">Active</Badge>
                     </div>
                  </div>
               </div>
            </Card>

            <Card title="日志归档策略" className="p-0 overflow-hidden">
               <div className="p-5 space-y-4">
                  <div className="flex justify-between items-center px-3 py-2 bg-slate-50 border border-slate-100 rounded-xl">
                     <span className="text-[10px] font-bold text-slate-600">审计日志留存周期</span>
                     <span className="text-xs font-black text-slate-900">365 天</span>
                  </div>
                  <div className="flex justify-between items-center px-3 py-2 bg-slate-50 border border-slate-100 rounded-xl">
                     <span className="text-[10px] font-bold text-slate-600">常规运维日志周期</span>
                     <span className="text-xs font-black text-slate-900">30 天</span>
                  </div>
               </div>
            </Card>
         </div>
      </div>
    </div>
  );
};

// --- Main View Component ---
export const AdminPortalView = ({ activeModule, onNavigate }: AdminPortalViewProps) => {
  const [notifications, setNotifications] = useState<{ id: number, message: string, type: 'success' | 'info' }[]>([]);
  
  const addNotification = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  return (
    <div className="h-full bg-[#f8fafc] flex flex-col min-h-screen relative">
      <div className="flex-1">
        {activeModule === 'overview' && <OverviewModule addNotification={addNotification} />}
        {activeModule === 'governance' && <GovernanceModule addNotification={addNotification} />}
        {activeModule === 'crawler' && <CrawlerModule addNotification={addNotification} />}
        {activeModule === 'agents' && <AgentsModule addNotification={addNotification} />}
        {activeModule === 'integration' && <IntegrationModule />}
        {activeModule === 'membership' && <MembershipModule />}
        {activeModule === 'config' && <GlobalConfigModule />}
        {activeModule === 'audit' && <SecurityAuditModule />}
      </div>
      
      {/* Notifications Portal */}
      <div className="fixed bottom-8 right-8 z-[1000] flex flex-col gap-3 items-end pointer-events-none">
        <AnimatePresence>
          {notifications.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }}
              className={cn(
                "px-6 py-3 rounded-2xl shadow-2xl border flex items-center gap-3 backdrop-blur-md pointer-events-auto",
                n.type === 'success' ? "bg-emerald-500/90 border-emerald-400 text-white" : "bg-slate-900/90 border-slate-700 text-white"
              )}
            >
              {n.type === 'success' ? <CheckCircle2 size={16} /> : <Info size={16} />}
              <span className="text-xs font-bold">{n.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {/* Footer Constraint Message */}
      <footer className="p-6 border-t border-slate-200 text-center bg-white/50 backdrop-blur-sm mt-auto">
        <p className="text-[10px] text-slate-400 font-medium tracking-wide">
          © 2026 OMNIBASE AI 管理中枢 • <span className="text-slate-500 font-bold italic underline decoration-slate-200">人工管控底座与 AI 自治安全合规架构</span>
        </p>
      </footer>
    </div>
  );
};
