import React, { useState, useEffect } from 'react';
import { 
  Brain, ShieldAlert, X, Plus, Trash2, CheckCircle2, Gem, Zap, Target, Infinity, LayoutTemplate, Sparkles 
} from 'lucide-react';

export default function App() {
  const [showRescueMode, setShowRescueMode] = useState(false);
  const [isPrepping, setIsPrepping] = useState(true);
  const [rescueTimer, setRescueTimer] = useState(4);
  const [rescueStep, setRescueStep] = useState(0);
  
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('foco_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    localStorage.setItem('foco_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    let interval = null;
    if (showRescueMode && !isPrepping) {
      interval = setInterval(() => {
        setRescueTimer(prev => {
          if (prev <= 1) {
            if (rescueStep === 0) { setRescueStep(1); return 7; }
            if (rescueStep === 1) { setRescueStep(2); return 8; }
            setRescueStep(0); return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [showRescueMode, isPrepping, rescueStep]);

  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: inputValue, completed: false }]);
    setInputValue("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 pb-20 font-sans">
      <header className="max-w-2xl mx-auto pt-10 px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Brain className="text-indigo-600" size={28} />
          <h1 className="text-xl font-black tracking-tight text-slate-800">FOCO TOTAL</h1>
        </div>
        <button 
          onClick={() => { setRescueTimer(4); setRescueStep(0); setIsPrepping(true); setShowRescueMode(true); }}
          className="bg-rose-50 text-rose-600 px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-rose-100 transition-colors"
        >
          <ShieldAlert size={16} /> MODO RESGATE
        </button>
      </header>

      <main className="max-w-2xl mx-auto px-6 mt-10 space-y-10">
        <section className="bg-white rounded-[32px] shadow-sm border border-slate-200 p-8">
          <h2 className="text-lg font-bold mb-6 text-slate-800 flex items-center gap-2">
            <Sparkles size={18} className="text-indigo-500" /> Minhas Tarefas
          </h2>
          <form onSubmit={addTask} className="flex gap-2 mb-8">
            <input 
              value={inputValue} 
              onChange={(e) => setInputValue(e.target.value)} 
              placeholder="O que vamos focar agora?" 
              className="flex-1 bg-slate-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-500 text-slate-600"
            />
            <button type="submit" className="bg-indigo-600 text-white px-5 rounded-2xl hover:bg-indigo-700 transition-all">
              <Plus size={24} />
            </button>
          </form>
          <div className="space-y-3">
            {tasks.map(t => (
              <div key={t.id} className="flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <button onClick={() => setTasks(tasks.map(item => item.id === t.id ? {...item, completed: !item.completed} : item))} className={t.completed ? 'text-emerald-500' : 'text-slate-300'}>
                    <CheckCircle2 size={26} fill={t.completed ? "currentColor" : "none"} stroke={t.completed ? "white" : "currentColor"} />
                  </button>
                  <span className={`text-[15px] font-medium ${t.completed ? 'line-through text-slate-400 opacity-60' : 'text-slate-700'}`}>{t.text}</span>
                </div>
                <button onClick={() => setTasks(tasks.filter(item => item.id !== t.id))} className="text-slate-300 hover:text-rose-500"><Trash2 size={18} /></button>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-8 text-amber-400">
              <Gem size={22} />
              <h2 className="text-sm font-black uppercase tracking-[0.2em]">Benefícios Premium</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <BenefitItem icon={<Zap className="text-amber-400" />} title="Advanced Rescue" desc="Personalize para dias difíceis." />
              <BenefitItem icon={<Target className="text-indigo-400" />} title="Guided Sessions" desc="Foco guiado por blocos." />
              <BenefitItem icon={<Infinity className="text-emerald-400" />} title="Continuous Focus" desc="Sessões sem limites." />
              <BenefitItem icon={<LayoutTemplate className="text-rose-400" />} title="Routine Templates" desc="Modelos de dia prontos." />
            </div>
          </div>
        </section>

        {/* VALORES DOS PLANOS REINTEGRADOS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <PlanCard title="Mensal" price="R$ 29,90" period="mês" />
            <PlanCard title="Trimestral" price="R$ 69,90" period="3 meses" highlight />
            <PlanCard title="Anual" price="R$ 199,90" period="ano" />
        </section>
      </main>

      {showRescueMode && (
        <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-6 text-white text-center">
          <button onClick={() => setShowRescueMode(false)} className="absolute top-8 right-8 text-white/20 hover:text-white"><X size={44} /></button>
          {isPrepping ? (
            <div className="max-w-md">
              <h2 className="text-4xl font-bold mb-10 tracking-tight">Respire com calma</h2>
              <button onClick={() => setIsPrepping(false)} className="bg-white text-slate-950 px-14 py-5 rounded-full font-black text-lg">ESTOU PRONTO</button>
            </div>
          ) : (
            <div>
              <h2 className="text-6xl font-black mb-16 tracking-[0.2em] uppercase">{rescueStep === 0 ? "Inspire" : rescueStep === 1 ? "Segure" : "Exale"}</h2>
              <div className="w-64 h-64 rounded-full border-2 border-white/10 flex items-center justify-center bg-white/5 mx-auto">
                <span className="text-9xl font-thin tabular-nums">{rescueTimer}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BenefitItem({ icon, title, desc }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="bg-white/5 p-3 rounded-2xl">{icon}</div>
      <div><p className="font-bold text-sm text-slate-100">{title}</p><p className="text-xs text-slate-400 mt-1 leading-relaxed">{desc}</p></div>
    </div>
  );
}

function PlanCard({ title, price, period, highlight }) {
  return (
    <div className={`p-8 rounded-[32px] border text-center ${highlight ? 'bg-white border-indigo-500 shadow-xl ring-1 ring-indigo-500' : 'bg-white border-slate-200'}`}>
      <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-4">{title}</h3>
      <div className="mb-6">
        <span className="text-3xl font-black text-slate-800">{price}</span>
        <span className="text-slate-400 text-sm font-medium">/{period}</span>
      </div>
      <button className={`w-full py-3.5 rounded-2xl text-xs font-bold ${highlight ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-600 border border-slate-200'}`}>Selecionar</button>
    </div>
  );
}