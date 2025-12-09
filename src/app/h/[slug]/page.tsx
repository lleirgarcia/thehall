import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { centsToEuros, formatNumber } from "@/lib/utils";
import { EntryCard } from "@/components/EntryCard";
import { EntryList } from "@/components/EntryList";
import { OfferingForm } from "@/components/OfferingForm";

interface HallPageProps {
  params: Promise<{ slug: string }>;
}

async function getHallWithEntries(slug: string) {
  const hall = await prisma.hall.findUnique({
    where: { slug },
    include: {
      entries: {
        orderBy: [{ amountCents: "desc" }, { createdAt: "asc" }],
      },
    },
  });

  return hall;
}

export async function generateMetadata({ params }: HallPageProps) {
  const { slug } = await params;
  const hall = await prisma.hall.findUnique({ where: { slug } });

  if (!hall) {
    return { title: "ERROR 404 - HALL NO ENCONTRADO" };
  }

  return {
    title: `${hall.name} // THE HALL`,
    description: `Entra en ${hall.name} y deja tu ofrenda digital.`,
  };
}

export default async function HallPage({ params }: HallPageProps) {
  const { slug } = await params;
  const hall = await getHallWithEntries(slug);

  if (!hall) {
    notFound();
  }

  const totalAmount = hall.entries.reduce(
    (sum, entry) => sum + entry.amountCents,
    0
  );

  const top10 = hall.entries.slice(0, 10);
  const rest = hall.entries.slice(10);

  return (
    <main className="min-h-screen bg-cyber-bg relative overflow-x-hidden">
      <div className="scanlines" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyber-purple/5 via-transparent to-transparent pointer-events-none" />

      {/* Header HUD */}
      <header className="relative z-20 border-b border-cyber-border bg-cyber-bg/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="font-display text-2xl font-bold tracking-tighter text-cyber-cyan hover:text-white transition-colors flex items-center gap-2"
          >
            <span className="text-cyber-purple">&lt;</span> THE HALL <span className="text-cyber-purple">/&gt;</span>
          </Link>
          
          <div className="hidden md:flex gap-6 font-mono text-xs text-cyber-cyan/60">
            <span>HALL_ID: {slug.toUpperCase()}</span>
            <span className="animate-pulse">● ONLINE</span>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Hall Info */}
        <div className="text-center mb-16 opacity-0 animate-fade-in">
          <div className="inline-block border border-cyber-purple/30 bg-cyber-purple/5 px-3 py-1 mb-4 rounded-full">
            <span className="font-mono text-xs text-cyber-purple tracking-widest uppercase">
              Secure Ego Archive
            </span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight glitch" data-text={hall.name}>
            {hall.name}
          </h1>
          
          <p className="font-mono text-cyber-cyan/60 max-w-lg mx-auto mb-10 text-sm">
            &gt; El Hall no juzga. El código es neutral.
            <br />
            &gt; Solo ordenamos a quienes han ofrecido algo al sistema.
          </p>

          {/* Stats Bar */}
          <div className="flex justify-center items-center gap-8 md:gap-16 border-y border-cyber-border py-6 bg-cyber-panel/50 backdrop-blur-sm max-w-3xl mx-auto rounded-lg">
            <div className="text-center">
              <div className="font-display text-3xl text-cyber-cyan text-glow">
                {formatNumber(hall.entries.length)}
              </div>
              <div className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest mt-1">
                Almas
              </div>
            </div>
            
            <div className="w-px h-10 bg-cyber-border" />
            
            <div className="text-center">
              <div className="font-display text-3xl text-cyber-purple text-glow-purple">
                {centsToEuros(totalAmount)} CR
              </div>
              <div className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest mt-1">
                Ofrecido
              </div>
            </div>
          </div>
        </div>

        {/* Offering Form */}
        <section className="mb-24 opacity-0 animate-fade-up stagger-1">
          <div className="max-w-2xl mx-auto">
            <div className="cyber-card p-1">
              <div className="bg-cyber-bg/90 p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6 border-b border-cyber-border pb-4">
                  <div className="w-3 h-3 bg-cyber-cyan rounded-full animate-pulse" />
                  <h2 className="font-display text-xl tracking-widest text-white">
                    NUEVA OFRENDA
                  </h2>
                </div>
                <OfferingForm hallSlug={slug} />
              </div>
            </div>
          </div>
        </section>

        {/* Top 10 Entries */}
        {top10.length > 0 && (
          <section className="mb-20">
            <div className="flex items-center gap-4 mb-10 opacity-0 animate-fade-in stagger-2">
              <h2 className="font-display text-2xl text-cyber-cyan">TOP_OFRENDAS</h2>
              <div className="h-px flex-1 bg-gradient-to-r from-cyber-cyan/50 to-transparent" />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {top10.map((entry, index) => (
                <div
                  key={entry.id}
                  className={`opacity-0 animate-fade-up stagger-${Math.min(index + 3, 7)}`}
                >
                  <EntryCard entry={entry} position={index + 1} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Rest of entries */}
        {rest.length > 0 && (
          <section className="max-w-4xl mx-auto">
             <div className="flex items-center gap-4 mb-8">
              <h2 className="font-display text-xl text-cyber-muted">RESTO_DEL_HALL ({rest.length})</h2>
              <div className="h-px flex-1 bg-cyber-border" />
            </div>
            <EntryList entries={rest} startPosition={11} />
          </section>
        )}

        {/* Empty state */}
        {hall.entries.length === 0 && (
          <div className="text-center py-24 opacity-0 animate-fade-in stagger-2 border border-dashed border-cyber-border rounded-lg">
            <p className="font-mono text-cyber-cyan/50">
              &lt;VACÍO&gt;
              <br/>
              El Hall espera tu ofrenda...
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
