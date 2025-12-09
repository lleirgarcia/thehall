"use client";

import Image from "next/image";
import { centsToEuros, truncate } from "@/lib/utils";

interface Entry {
  id: string;
  nickname: string;
  phrase: string;
  amountCents: number;
  imageUrl: string | null;
}

interface EntryCardProps {
  entry: Entry;
  position: number;
}

export function EntryCard({ entry, position }: EntryCardProps) {
  const isTop3 = position <= 3;

  return (
    <div className={`cyber-card group h-full flex flex-col ${isTop3 ? 'border-cyber-purple/30' : ''}`}>
      {/* Rank Badge */}
      <div className={`absolute top-0 right-0 px-3 py-1 font-mono text-xs font-bold z-10
        ${isTop3 ? 'bg-cyber-purple text-black' : 'bg-cyber-cyan/10 text-cyber-cyan border-b border-l border-cyber-cyan/20'}`}>
        #{String(position).padStart(2, '0')}
      </div>

      {/* Image Container */}
      <div className="aspect-square relative bg-black overflow-hidden border-b border-cyber-border group-hover:border-cyber-cyan/30 transition-colors">
        {entry.imageUrl ? (
          <>
            <Image
              src={entry.imageUrl}
              alt={entry.nickname}
              fill
              className="object-cover"
              unoptimized
            />
            {/* Scanline overlay over image - matches the example style */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_2px)] z-10 pointer-events-none" />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center relative bg-black">
             <div className="absolute inset-0 border-[0.5px] border-cyber-cyan/10 m-1" />
             <span className="font-display text-2xl text-cyber-cyan/20 group-hover:text-cyber-cyan/40 transition-colors">
               {entry.nickname.charAt(0).toUpperCase()}
             </span>
          </div>
        )}
        
        {/* Tech corners */}
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyber-cyan/50" />
      </div>

      {/* Info */}
      <div className="p-5 flex-1 flex flex-col justify-between bg-cyber-bg/50">
        <div>
          <div className="font-display text-lg text-white font-bold mb-1 tracking-wide truncate group-hover:text-cyber-cyan transition-colors">
            {entry.nickname}
          </div>
          <p className="font-mono text-xs text-cyber-cyan/60 mb-4 line-clamp-2 min-h-[2.5em]">
            &gt; {truncate(entry.phrase, 50)}
          </p>
        </div>
        
        <div className="flex justify-between items-end border-t border-cyber-border pt-3 mt-2">
          <span className="font-mono text-[10px] text-cyber-muted">OFRENDA</span>
          <span className={`font-display text-xl ${isTop3 ? 'text-cyber-purple text-glow-purple' : 'text-cyber-cyan'}`}>
            {centsToEuros(entry.amountCents)} CR
          </span>
        </div>
      </div>
    </div>
  );
}
