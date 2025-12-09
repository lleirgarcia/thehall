import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { centsToEuros, formatNumber } from "@/lib/utils";

async function getStats() {
  const [totalEntries, totalAmountResult, totalHalls] = await Promise.all([
    prisma.entry.count(),
    prisma.entry.aggregate({
      _sum: {
        amountCents: true,
      },
    }),
    prisma.hall.count(),
  ]);

  return {
    souls: totalEntries,
    totalOffered: totalAmountResult._sum.amountCents || 0,
    activeHalls: totalHalls,
  };
}

export default async function LandingPage() {
  const stats = await getStats();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="cyber-grid" />
      <div className="scanlines" />
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-transparent to-transparent z-[-1]" />
      
      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* System Status */}
        <div className="flex justify-center mb-8 opacity-0 animate-fade-in">
          <div className="border border-cyber-cyan/30 bg-cyber-cyan/5 px-4 py-1 rounded-sm backdrop-blur-sm">
            <span className="font-mono text-xs text-cyber-cyan typing-cursor">
              HALL_PROTOCOL: ACTIVE
            </span>
          </div>
        </div>

        {/* Title */}
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-4 opacity-0 animate-fade-in stagger-1 glitch" data-text="THE HALL">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-white to-cyber-purple">
            THE HALL
          </span>
        </h1>

        {/* Subtitle */}
        <p className="font-mono text-sm md:text-base text-cyber-cyan/70 mb-16 opacity-0 animate-fade-in stagger-2 max-w-lg mx-auto">
          &gt; UN ARCHIVO ETERNO PARA EL EGO DIGITAL.
          <br />
          &gt; OFRECE ALGO AL VACÍO Y SÉ RECORDADO.
        </p>

        {/* Stats HUD */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 opacity-0 animate-fade-up stagger-3">
          <StatModule 
            label="ALMAS_DIGITALIZADAS" 
            value={formatNumber(stats.souls)} 
            icon="👤"
          />
          <StatModule 
            label="VALOR_OFRECIDO" 
            value={`${centsToEuros(stats.totalOffered)} CR`} 
            icon="💠"
            highlight
          />
          <StatModule 
            label="HALLS_ACTIVOS" 
            value={formatNumber(stats.activeHalls)} 
            icon="🔗"
          />
        </div>

        {/* CTA Button */}
        <div className="opacity-0 animate-fade-up stagger-4">
          <Link href="/h/global" className="cyber-button inline-block text-xl px-10 py-4">
            [ ENTRAR_AL_HALL ]
          </Link>
        </div>
      </div>

      {/* Footer HUD */}
      <div className="absolute bottom-10 left-0 right-0 px-10 flex justify-between items-end opacity-50 font-mono text-[10px] text-cyber-cyan">
        <div className="hidden md:block">
          THE_HALL_SYSTEM_V.3.0<br/>
          IMMUTABLE_MEMORY_CORE
        </div>
        <div className="flex gap-4">
          <span>EGO: 100%</span>
          <span>VOID: INFINITE</span>
          <span>NET: SECURE</span>
        </div>
      </div>
    </main>
  );
}

function StatModule({ label, value, icon, highlight = false }: { label: string; value: string; icon: string; highlight?: boolean }) {
  return (
    <div className={`cyber-card p-6 ${highlight ? 'border-cyber-purple/50' : ''}`}>
      <div className="flex justify-between items-start mb-2">
        <span className="font-mono text-xs text-cyber-muted">{label}</span>
        <span className="text-lg opacity-50">{icon}</span>
      </div>
      <div className={`font-display text-3xl md:text-4xl ${highlight ? 'text-cyber-purple text-glow-purple' : 'text-cyber-cyan text-glow'}`}>
        {value}
      </div>
      {/* Decorative lines */}
      <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-cyber-cyan/30" />
      <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-cyber-cyan/30" />
    </div>
  );
}
