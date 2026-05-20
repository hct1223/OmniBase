import React, { useState, useEffect } from "react";
import { AdminPortalView } from './components/AdminPortal';
import { 
  Plus, 
  Search, 
  Send, 
  MessageSquare, 
  Cpu, 
  Globe, 
  Database, 
  LayoutDashboard, 
  ListFilter, 
  BookOpen, 
  ShieldCheck, 
  Settings, 
  Activity, 
  Zap, 
  Trash2, 
  Layout, 
  ChevronRight, 
  Menu, 
  ExternalLink, 
  BrainCircuit, 
  Terminal, 
  ScrollText, 
  Fingerprint, 
  ShieldAlert, 
  Link2, 
  Server, 
  FileText, 
  History, 
  X, 
  ChevronDown, 
  ArrowRight, 
  RefreshCcw, 
  PlayCircle, 
  Workflow, 
  Download,
  Layers,
  LineChart,
  Boxes,
  Code2,
  Library,
  Eye,
  Book,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Markdown from "react-markdown";
import { chat, research } from "./lib/api";

// --- Utilities ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

type ViewType = 'chat' | 'admin';
type AdminModule = 'overview' | 'governance' | 'crawler' | 'agents' | 'integration' | 'membership' | 'config' | 'audit';

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick,
  badge
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void,
  badge?: string
}) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 text-sm",
      active 
        ? "bg-slate-100 text-slate-900 font-semibold" 
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    )}
  >
    <Icon size={18} className={cn(active ? "text-slate-900" : "text-slate-400")} />
    <span>{label}</span>
    {badge && (
      <span className="ml-auto text-[10px] font-bold text-blue-500 bg-blue-50 px-1.5 py-0.5 rounded uppercase">
        {badge}
      </span>
    )}
  </button>
);

const Card = ({ children, className, onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => (
  <div 
    onClick={onClick}
    className={cn(
      "bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden", 
      onClick && "cursor-pointer",
      className
    )}
  >
    {children}
  </div>
);

const Badge = ({ children, variant = 'default', className }: { children: React.ReactNode, variant?: 'default' | 'success' | 'warning' | 'info', className?: string }) => {
  const styles = {
    default: "bg-slate-100 text-slate-600",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    info: "bg-blue-100 text-blue-700"
  };
  return (
    <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider", styles[variant], className)}>
      {children}
    </span>
  );
};


// --- Management Platform Refactoring: Remaining components removed to reduce sprawl ---
// The following block replaces the old separate view components as per the 9-module refactoring request.
// "IntelligentLabView" (Chat) remains for the 'chat' view.
// All other management/control functions are now centralized in "AdminPortalView".


// --- View: Intelligent Lab ---
const IntelligentLabView = ({ 
  sessions, 
  setSessions, 
  activeSessionId, 
  setActiveSessionId, 
  handleNewChat,
  updateActiveSession 
}: {
  sessions: any[],
  setSessions: React.Dispatch<React.SetStateAction<any[]>>,
  activeSessionId: string,
  setActiveSessionId: React.Dispatch<React.SetStateAction<string>>,
  handleNewChat: () => void,
  updateActiveSession: (newMessages: any[], newTitle?: string) => void
}) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'research'>('chat');
  const [prompt, setPrompt] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Research State
  const [researchTopic, setResearchTopic] = useState("");
  const [researchReport, setResearchReport] = useState<string | null>(null);

  const activeSession = sessions.find(s => s.id === activeSessionId) || sessions[0];

  const handleChat = async () => {
    if (!prompt.trim()) return;
    
    const userMsg = { role: 'user' as const, content: prompt };
    const updatedMessages = [...activeSession.messages, userMsg];
    
    // Update parent state immediately
    const newTitle = activeSession.messages.length === 0 ? prompt.slice(0, 15) + '...' : undefined;
    updateActiveSession(updatedMessages, newTitle);
    
    setPrompt("");
    setIsTyping(true);
    
    try {
      const res = await chat(prompt, activeSession.messages);
      const assistantMsg = { role: 'assistant' as const, content: res.content };
      updateActiveSession([...updatedMessages, assistantMsg]);
    } catch (e) {
      updateActiveSession([...updatedMessages, { role: 'assistant', content: "抱歉，出错了。请稍后再试。" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleResearch = async () => {
    if (!researchTopic.trim()) return;
    setIsTyping(true);
    setResearchReport(null);
    try {
      const res = await research(researchTopic, "deep");
      setResearchReport(res.report);
    } catch (e) {
      setResearchReport("研究任务失败，请检查网络连接或 API 配置。");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500 overflow-hidden -m-8">
      {/* Tab Switcher - Floating Style */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex bg-white/80 backdrop-blur shadow-sm p-1 rounded-xl border border-slate-200">
        <button 
          onClick={() => setActiveTab('chat')}
          className={cn("px-6 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all", activeTab === 'chat' ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900")}
        >
          智能对话
        </button>
        <button 
          onClick={() => setActiveTab('research')}
          className={cn("px-6 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all", activeTab === 'research' ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900")}
        >
          深度研究
        </button>
      </div>

      <div className="flex-1 flex min-h-0 bg-white">
        {activeTab === 'chat' ? (
          <>
            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col relative bg-white">
              <div className="flex-1 overflow-y-auto p-8 pt-20 space-y-8 scroll-smooth">
                {activeSession.messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-6 pt-20">
                    <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center relative">
                      <BrainCircuit size={40} className="text-blue-500" />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-4 border-white flex items-center justify-center">
                        <Zap size={12} className="text-white" />
                      </div>
                    </div>
                    <div className="max-w-md space-y-2">
                      <h2 className="text-2xl font-bold tracking-tight text-slate-900">有什么我可以帮您的？</h2>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        我是 OmniBase AI 业务辅助引擎。我可以为您进行策略研究、数据解读或协助您处理复杂的行业文档。
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 max-w-lg w-full">
                      {[
                        "分析 2026 年制造业趋势",
                        "如何对接外部 ERP 数据？",
                        "生成一份供应链风险周报",
                        "解读这份存量业务更新方案"
                      ].map(suggestion => (
                        <button 
                          key={suggestion}
                          onClick={() => { setPrompt(suggestion); }}
                          className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl text-left text-xs font-medium text-slate-600 transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="max-w-3xl mx-auto w-full space-y-8 pb-32">
                    {activeSession.messages.map((m, i) => (
                      <div key={i} className={cn("flex gap-6", m.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                        <div className={cn(
                          "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                          m.role === 'user' ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-blue-600"
                        )}>
                          {m.role === 'user' ? <Activity size={18} /> : <BrainCircuit size={18} />}
                        </div>
                        <div className={cn(
                          "markdown-body flex-1 prose prose-slate max-w-none text-[15px] leading-relaxed py-1",
                          m.role === 'user' ? "text-slate-800" : "text-slate-900"
                        )}>
                          <Markdown>{m.content}</Markdown>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex gap-6">
                        <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center shrink-0 shadow-sm">
                          <BrainCircuit size={18} />
                        </div>
                        <div className="flex items-center gap-1.5 py-4">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Float Input */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-white via-white to-transparent">
                <div className="max-w-3xl mx-auto">
                  <div className="relative flex items-end bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-100/50 p-2 focus-within:border-blue-500/50 transition-all">
                    <textarea 
                      rows={1}
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleChat();
                        }
                      }}
                      placeholder="发送消息，Shift + Enter 换行..."
                      className="flex-1 max-h-48 resize-none bg-transparent border-none focus:ring-0 text-sm px-3 py-2.5 scrollbar-hide"
                    />
                    <div className="flex items-center gap-2 pb-1 pr-1">
                      <div className="text-[10px] text-slate-400 font-medium px-2 py-1 bg-slate-50 rounded italic">支持 Markdown</div>
                      <button 
                        onClick={handleChat}
                        disabled={isTyping || !prompt.trim()}
                        className="p-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-30 shadow-sm"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                  <p className="text-center text-[10px] text-slate-400 mt-4 leading-loose">
                    OmniBase 可能会产生错误信息，请核实重要内容。
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row gap-6 p-8 pt-20 overflow-hidden bg-slate-50">
            <Card className="w-full md:w-80 p-6 space-y-6 bg-white shrink-0">
              <div className="space-y-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Search size={18} className="text-blue-500" /> 研究课题配置
                </h3>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">课题范畴</label>
                  <textarea 
                    value={researchTopic}
                    onChange={(e) => setResearchTopic(e.target.value)}
                    placeholder="输入您想深度研究的课题..."
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 min-h-[160px] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">研判等级</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="px-3 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all">标准概览</button>
                    <button className="px-3 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-lg shadow-slate-900/10">深度研判</button>
                  </div>
                </div>
                <button 
                  onClick={handleResearch}
                  disabled={isTyping || !researchTopic}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all disabled:opacity-50 mt-4 shadow-xl shadow-blue-600/20"
                >
                  {isTyping ? <Activity size={18} className="animate-spin" /> : <Globe size={18} />}
                  执行深度研究
                </button>
              </div>
            </Card>
            
            <Card className="flex-1 flex flex-col bg-white border-slate-200">
              <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/10">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <FileText size={18} className="text-blue-500" /> 研究分析报告
                </h3>
                {researchReport && (
                  <div className="flex gap-2">
                    <Badge variant="success">已生成</Badge>
                  </div>
                )}
              </div>
              <div className="flex-1 overflow-y-auto p-12 bg-white selection:bg-blue-50">
                {researchReport ? (
                  <div className="max-w-3xl mx-auto markdown-body">
                    <Markdown>{researchReport}</Markdown>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    {isTyping ? (
                      <div className="space-y-6">
                        <div className="relative">
                          <div className="w-16 h-16 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin mx-auto" />
                          <Activity size={24} className="absolute inset-0 m-auto text-blue-600 animate-pulse" />
                        </div>
                        <div>
                          <p className="text-slate-900 font-bold text-lg">正在构建研判模型...</p>
                          <p className="max-w-xs mx-auto text-xs text-slate-400 mt-2">AI 正在搜集全域情报、进行逻辑推演并撰写专业研究报告</p>
                        </div>
                      </div>
                    ) : (
                      <div className="opacity-40">
                        <Search size={64} className="mb-4 mx-auto text-slate-200" />
                        <p className="text-lg font-bold">暂无活跃研究报告</p>
                        <p className="text-sm text-slate-400">请在左侧仪表盘配置课题并执行</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
};

// --- Main App ---
export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('admin');
  const [activeAdminModule, setActiveAdminModule] = useState<AdminModule>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Lifted Chat State
  const [sessions, setSessions] = useState<{ id: string, title: string, messages: { role: 'user' | 'assistant', content: string }[] }[]>([
    { id: '1', title: '全域数据治理方案初稿', messages: [] },
    { id: '2', title: '芯片测研实验室规划', messages: [] },
    { id: '3', title: '存量业务系统对接规范', messages: [] }
  ]);
  const [activeSessionId, setActiveSessionId] = useState('1');

  // Agent Management State
  const [agents, setAgents] = useState([
    { id: '1', name: "舆情合规官", role: "分析全网政策并识别企业合规风险", goal: "实时监控行业动态，自动生成合规预警报告", tools: ["全网搜索", "政策数据库", "PDF 解析"], status: "Active", count: "1,204" },
    { id: '2', name: "数据治理专家", role: "自动清洗接入的杂乱业务数据", goal: "确保接入系统的所有数据符合企业治理标准", tools: ["数据清洗引擎", "Schema 验证", "异常检测"], status: "Active", count: "482" },
    { id: '3', name: "行业研报员", role: "根据实时情报撰写深度行业报告", goal: "每周生成高质量行业深度研究分析", tools: ["深度搜索", "研报生成器", "图表绘制"], status: "Idle", count: "89" },
    { id: '4', name: "系统运维助手", role: "监控全域系统集成状态与连接性", goal: "实时监控 API 状态与数据库健康度", tools: ["系统探测器", "链路追踪", "告警中心"], status: "Active", count: "3,110" },
  ]);
  const [isCreateAgentOpen, setIsCreateAgentOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<any>(null);

  // Data Management State
  const [dataSources, setDataSources] = useState([
    { name: "ERP 企业管理系统", type: "API", status: "连接正常", data: "45.2 MB", time: "5min 前", health: 98, progress: 100 },
    { name: "全行业政策监控", type: "Spider", status: "运行中", data: "128 KB", time: "实时", health: 92, progress: 65 },
    { name: "CRM 客户关系管理", type: "DB", status: "警告", data: "1.2 GB", time: "2h 前", health: 75, progress: 100 },
    { name: "行业新闻聚合器", type: "RSS", status: "连接正常", data: "12 MB", time: "1h 前", health: 99, progress: 100 },
  ]);
  const [isNewSystemModalOpen, setIsNewSystemModalOpen] = useState(false);

  // Agent Creation Logic
  const [newAgentName, setNewAgentName] = useState("");
  const [newAgentRole, setNewAgentRole] = useState("");
  const [newAgentGoal, setNewAgentGoal] = useState("");

  const handleCreateAgent = () => {
    if (!newAgentName.trim()) return;
    const newAgent = {
      id: Date.now().toString(),
      name: newAgentName,
      role: newAgentRole,
      goal: newAgentGoal,
      tools: ["基础认知", "语义理解"],
      status: "Active",
      count: "0"
    };
    setAgents(prev => [...prev, newAgent]);
    setNewAgentName("");
    setNewAgentRole("");
    setNewAgentGoal("");
    setIsCreateAgentOpen(false);
  };

  const handleUpdateAgent = (updatedAgent: any) => {
    setAgents(prev => prev.map(a => a.id === updatedAgent.id ? updatedAgent : a));
  };

  // Intelligence Collection State
  const [presetIntelligenceSources, setPresetIntelligenceSources] = useState([
    { id: '1', name: '官方政策通报台', status: '已激活', count: '每日 20+ 项', enabled: true },
    { id: '2', name: '主要招投标聚合', status: '待配置', count: '-', enabled: false },
    { id: '3', name: '行业舆情负面预警', status: '已激活', count: '实时监控', enabled: true },
    { id: '4', name: '全球供应链动态', status: '已激活', count: '多语种解析', enabled: true },
  ]);
  const [customCrawlTasks, setCustomCrawlTasks] = useState<any[]>([]);
  const [newCrawlUrl, setNewCrawlUrl] = useState("");
  const [newCrawlFreq, setNewCrawlFreq] = useState("每小时");
  const [newCrawlStrategy, setNewCrawlStrategy] = useState("摘要与情感分析");

  const togglePresetSource = (id: string) => {
    setPresetIntelligenceSources(prev => prev.map(s => 
      s.id === id ? { ...s, enabled: !s.enabled, status: !s.enabled ? '已激活' : '待配置' } : s
    ));
  };

  const handleAddCustomCrawl = () => {
    if (!newCrawlUrl.trim()) return;
    const newTask = {
      id: Date.now().toString(),
      url: newCrawlUrl,
      freq: newCrawlFreq,
      strategy: newCrawlStrategy,
      status: '初始化'
    };
    setCustomCrawlTasks(prev => [newTask, ...prev]);
    setNewCrawlUrl("");
    
    // Also add to dataSources for visibility
    let hostname = newCrawlUrl;
    try {
      hostname = new URL(newCrawlUrl).hostname || newCrawlUrl;
    } catch (e) {
      // Not a full URL, use as is
    }
    
    setDataSources(prev => [{
      name: `采集: ${hostname}`,
      type: "Spider",
      status: "待验证",
      data: "0 B",
      time: "刚刚",
      health: 100,
      progress: 0
    }, ...prev]);
  };

  // Global Shortcut for New Chat (⌘K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        handleNewChat();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // New System Form State
  const [newSystemName, setNewSystemName] = useState("");
  const [newSystemType, setNewSystemType] = useState("API");
  const [newSystemCreds, setNewSystemCreds] = useState("");

  const handleAddSystem = () => {
    if (!newSystemName.trim()) return;
    const newEntry = {
      name: newSystemName,
      type: newSystemType,
      status: "待验证",
      data: "0 B",
      time: "刚刚",
      health: 100,
      progress: 0
    };
    setDataSources(prev => [newEntry, ...prev]);
    setIsNewSystemModalOpen(false);
    setNewSystemName("");
    setNewSystemCreds("");
  };

  const handleNewChat = () => {
    const newId = Date.now().toString();
    setSessions(prev => [{ id: newId, title: '新对话', messages: [] }, ...prev]);
    setActiveSessionId(newId);
    setCurrentView('chat');
  };

  const updateActiveSession = (newMessages: { role: 'user' | 'assistant', content: string }[], newTitle?: string) => {
    setSessions(prev => prev.map(s => 
      s.id === activeSessionId 
        ? { ...s, messages: newMessages, title: newTitle || s.title } 
        : s
    ));
  };

  return (
    <div className="flex h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900 overflow-hidden">
      {/* Sidebar - Kimi Style */}
      <AnimatePresence mode="wait">
        {sidebarOpen && (
          <motion.aside 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 260, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-r border-slate-100 flex flex-col z-50 shrink-0 bg-[#F9FAFB]/50"
          >
            {/* Sidebar Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                  <BrainCircuit size={20} className="text-white" />
                </div>
                <span className="font-bold text-lg tracking-tighter">OmniBase</span>
              </div>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 hover:bg-slate-200/50 rounded-lg text-slate-400 transition-colors"
              >
                <ChevronRight size={18} className="rotate-180" />
              </button>
            </div>

            {/* New Chat Button */}
            <div className="px-4 mb-3">
              <button 
                onClick={handleNewChat}
                className="w-full flex items-center justify-between px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 hover:border-slate-300 hover:shadow-sm transition-all shadow-sm group active:scale-[0.98]"
              >
                <div className="flex items-center gap-2">
                  <BrainCircuit size={16} className="text-blue-500" />
                  <span>新建对话</span>
                </div>
                <span className="text-[10px] text-slate-300 font-mono">⌘ K</span>
              </button>
            </div>

            {/* Nav Groups */}
            <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
              <div className="pb-2 px-3 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">管理平台模块</span>
              </div>
              <SidebarItem 
                icon={LayoutDashboard} 
                label="系统总览仪表盘" 
                active={currentView === 'admin' && activeAdminModule === 'overview'} 
                onClick={() => { setCurrentView('admin'); setActiveAdminModule('overview'); }} 
              />
              <SidebarItem 
                icon={BookOpen} 
                label="知识治理运维" 
                active={currentView === 'admin' && activeAdminModule === 'governance'} 
                onClick={() => { setCurrentView('admin'); setActiveAdminModule('governance'); }} 
              />
              <SidebarItem 
                icon={Globe} 
                label="全网爬虫后台" 
                active={currentView === 'admin' && activeAdminModule === 'crawler'} 
                onClick={() => { setCurrentView('admin'); setActiveAdminModule('crawler'); }} 
              />
              <SidebarItem 
                icon={BrainCircuit} 
                label="智能体管理平台" 
                active={currentView === 'admin' && activeAdminModule === 'agents'} 
                onClick={() => { setCurrentView('admin'); setActiveAdminModule('agents'); }} 
              />
              <SidebarItem 
                icon={Workflow} 
                label="业务系统对接" 
                active={currentView === 'admin' && activeAdminModule === 'integration'} 
                onClick={() => { setCurrentView('admin'); setActiveAdminModule('integration'); }} 
              />
              <SidebarItem 
                icon={ShieldAlert} 
                label="团队与权限管理" 
                active={currentView === 'admin' && activeAdminModule === 'membership'} 
                onClick={() => { setCurrentView('admin'); setActiveAdminModule('membership'); }} 
              />
              <SidebarItem 
                icon={Settings} 
                label="全局参数配置" 
                active={currentView === 'admin' && activeAdminModule === 'config'} 
                onClick={() => { setCurrentView('admin'); setActiveAdminModule('config'); }} 
              />
              <SidebarItem 
                icon={ScrollText} 
                label="安全审计与运维" 
                active={currentView === 'admin' && activeAdminModule === 'audit'} 
                onClick={() => { setCurrentView('admin'); setActiveAdminModule('audit'); }} 
              />

              {/* History Section */}
              <div className="pt-6 pb-2 px-3 flex items-center justify-between group">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">最近 AI 对话</span>
                <ChevronRight size={12} className="text-slate-300 cursor-pointer" />
              </div>
              <div className="space-y-0.5 pb-4">
                {sessions.map(session => (
                  <button
                    key={session.id}
                    onClick={() => {
                      setActiveSessionId(session.id);
                      setCurrentView('chat');
                    }}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-lg transition-all text-xs truncate flex items-center gap-2",
                      activeSessionId === session.id && currentView === 'chat'
                        ? "bg-slate-200/50 text-slate-900 font-bold" 
                        : "text-slate-500 hover:bg-slate-100/50 hover:text-slate-900"
                    )}
                  >
                    <MessageSquare size={14} className={activeSessionId === session.id && currentView === 'chat' ? "text-blue-500" : "text-slate-400"} />
                    <span className="truncate">{session.title || "新对话"}</span>
                  </button>
                ))}
              </div>
            </nav>

            {/* Sidebar Bottom */}
            <div className="p-4 space-y-3 mt-auto border-t border-slate-100">
              <button className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors">
                <Activity size={14} />
                <span>获取应用程序</span>
              </button>
              <div className="flex items-center gap-3 p-2 hover:bg-slate-100 rounded-xl transition-all cursor-pointer group">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                  AD
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">管理员账户</p>
                  <p className="text-[10px] text-slate-400 truncate">OmniBase Pro</p>
                </div>
                <Settings size={14} className="text-slate-400 group-hover:rotate-45 transition-transform" />
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-white relative">
        {/* Sticky Toggle (When sidebar closed) */}
        {!sidebarOpen && (
          <button 
            onClick={() => setSidebarOpen(true)}
            className="absolute top-4 left-4 z-50 p-2 bg-white border border-slate-200 rounded-xl shadow-sm text-slate-500 hover:bg-slate-50 transition-all"
          >
            <Menu size={20} />
          </button>
        )}

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView === 'admin' ? activeAdminModule : currentView}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {currentView === 'chat' && (
                <IntelligentLabView 
                  sessions={sessions}
                  setSessions={setSessions}
                  activeSessionId={activeSessionId}
                  setActiveSessionId={setActiveSessionId}
                  handleNewChat={handleNewChat}
                  updateActiveSession={updateActiveSession}
                />
              )}
              {currentView === 'admin' && (
                <AdminPortalView 
                  activeModule={activeAdminModule} 
                  onNavigate={(mod) => setActiveAdminModule(mod)} 
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {isCreateAgentOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsCreateAgentOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-600/20"><BrainCircuit size={24} /></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">创建新智能体</h3>
                    <p className="text-xs text-slate-500 mt-0.5">定义智能体的角色、目标与其专有技能</p>
                  </div>
                </div>
                <button onClick={() => setIsCreateAgentOpen(false)} className="p-2 hover:bg-slate-200 rounded-xl text-slate-400 transition-colors"><X size={20} /></button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">智能体名称</label>
                  <input 
                    value={newAgentName}
                    onChange={(e) => setNewAgentName(e.target.value)}
                    placeholder="例如：行业趋势分析官" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">角色定义</label>
                  <input 
                    value={newAgentRole}
                    onChange={(e) => setNewAgentRole(e.target.value)}
                    placeholder="简要描述其核心职责..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">长期目标 / 工作流</label>
                  <textarea 
                    value={newAgentGoal}
                    onChange={(e) => setNewAgentGoal(e.target.value)}
                    placeholder="描述该智能体应如何自动化处理任务..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none min-h-[120px] resize-none" 
                  />
                </div>
                <button 
                  onClick={handleCreateAgent}
                  disabled={!newAgentName.trim()}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98] disabled:opacity-50"
                >
                  <Workflow size={18} />
                  部署并激活智能体
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {isNewSystemModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsNewSystemModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Server size={20} className="text-blue-500" /> 接入现有业务系统
                </h3>
                <button onClick={() => setIsNewSystemModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="p-8 space-y-6 overflow-y-auto max-h-[80vh]">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'API 接口', type: 'API', icon: Activity, desc: 'RESTful/SOAP' },
                    { label: '数据库直连', type: 'DB', icon: Database, desc: 'MySQL/SQLServer' },
                    { label: 'Webhook', type: 'Webhook', icon: Zap, desc: '实时事件触发' }
                  ].map(type => (
                    <button 
                      key={type.label} 
                      onClick={() => setNewSystemType(type.type)}
                      className={cn(
                        "flex flex-col items-center gap-3 p-4 rounded-2xl border transition-all text-center",
                        newSystemType === type.type ? "border-blue-500 bg-blue-50/50 shadow-sm" : "border-slate-100 hover:border-slate-300 hover:bg-slate-50"
                      )}
                    >
                      <type.icon size={24} className={newSystemType === type.type ? "text-blue-500" : "text-slate-400"} />
                      <div>
                        <p className={cn("text-xs font-bold", newSystemType === type.type ? "text-blue-700" : "text-slate-900")}>{type.label}</p>
                        <p className="text-[10px] text-slate-400 mt-1">{type.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">系统名称</label>
                    <input 
                      value={newSystemName}
                      onChange={(e) => setNewSystemName(e.target.value)}
                      placeholder="例如：上海中心仓 SAP 系统" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">访问凭证 (Token/Key)</label>
                    <input 
                      type="password" 
                      value={newSystemCreds}
                      onChange={(e) => setNewSystemCreds(e.target.value)}
                      placeholder="••••••••••••••••" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20" 
                    />
                  </div>
                </div>
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100/50">
                  <p className="text-xs text-amber-700 leading-relaxed">
                    <strong>安全提示：</strong>OmniBase 采用企业级脱敏加密技术，所有接入数据的凭证将经过硬件级加密存储，绝不以明文形式流转或超出企业专用计算域。
                  </p>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 flex gap-4">
                <button onClick={() => setIsNewSystemModalOpen(false)} className="flex-1 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">取消</button>
                <button 
                  onClick={handleAddSystem}
                  className="flex-1 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 active:scale-[0.98]"
                >
                  确认并测试连接
                </button>
              </div>
            </motion.div>
          </div>
        )}

      </AnimatePresence>
    </div>
  );
}
