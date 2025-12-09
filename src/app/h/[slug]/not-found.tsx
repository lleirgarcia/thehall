import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 relative bg-cyber-bg overflow-hidden">
      <div className="scanlines" />
      <div className="cyber-grid" />
      
      <div className="relative z-10 text-center max-w-lg cyber-card p-10">
        <div className="font-display text-9xl text-cyber-cyan/20 font-bold mb-4 glitch" data-text="404">
          404
        </div>
        <h1 className="font-mono text-xl text-cyber-cyan mb-4 uppercase tracking-widest">
          Error: Nodo no encontrado
        </h1>
        <p className="font-mono text-cyber-muted text-sm mb-10">
          &gt; La dirección de memoria solicitada no existe o ha sido borrada del sistema.
        </p>
        <Link href="/" className="cyber-button inline-block">
          [ REINICIAR SISTEMA ]
        </Link>
      </div>
    </main>
  );
}
