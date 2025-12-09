"use client";

import { centsToEuros, truncate } from "@/lib/utils";

interface Entry {
  id: string;
  nickname: string;
  phrase: string;
  amountCents: number;
}

interface EntryListProps {
  entries: Entry[];
  startPosition: number;
}

export function EntryList({ entries, startPosition }: EntryListProps) {
  return (
    <div className="border border-cyber-border rounded-sm bg-cyber-panel/30 overflow-hidden">
      {/* Header */}
      <div className="grid grid-cols-12 gap-4 p-3 bg-cyber-cyan/5 border-b border-cyber-border font-mono text-xs text-cyber-cyan/70 uppercase">
        <div className="col-span-1 text-center">POS</div>
        <div className="col-span-8 md:col-span-9">DATOS_DEL_ALMA</div>
        <div className="col-span-3 md:col-span-2 text-right">VALOR</div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-cyber-border/50">
        {entries.map((entry, index) => (
          <div
            key={entry.id}
            className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-cyber-cyan/5 transition-colors group font-mono text-sm"
          >
            <div className="col-span-1 text-center text-cyber-muted group-hover:text-cyber-cyan">
              {String(startPosition + index).padStart(3, '0')}
            </div>
            
            <div className="col-span-8 md:col-span-9 overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-baseline md:gap-3">
                <span className="font-bold text-cyber-text truncate">{entry.nickname}</span>
                <span className="text-xs text-cyber-muted truncate hidden md:inline-block">
                  // {truncate(entry.phrase, 60)}
                </span>
              </div>
              {/* Mobile only phrase */}
              <div className="md:hidden text-xs text-cyber-muted truncate mt-1">
                {truncate(entry.phrase, 40)}
              </div>
            </div>
            
            <div className="col-span-3 md:col-span-2 text-right font-display text-cyber-cyan">
              {centsToEuros(entry.amountCents)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
