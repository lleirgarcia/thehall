"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { generateAvatarUrl } from "@/lib/utils";
import Image from "next/image";

interface OfferingFormProps {
  hallSlug: string;
}

export function OfferingForm({ hallSlug }: OfferingFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nickname, setNickname] = useState("");
  const [generatedAvatar, setGeneratedAvatar] = useState<string | null>(null);

  // Generate avatar preview when nickname changes
  useEffect(() => {
    if (nickname.trim().length > 0) {
      const avatarUrl = generateAvatarUrl(nickname.trim());
      setGeneratedAvatar(avatarUrl);
    } else {
      setGeneratedAvatar(null);
    }
  }, [nickname]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const imageUrl = formData.get("imageUrl") as string;
    
    // Use generated avatar if no custom URL provided
    const finalImageUrl = imageUrl?.trim() || generatedAvatar || null;

    const data = {
      nickname: formData.get("nickname") as string,
      phrase: formData.get("phrase") as string,
      amount: formData.get("amount") as string,
      imageUrl: finalImageUrl,
    };

    try {
      const response = await fetch(`/api/halls/${hallSlug}/entries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "ERROR EN LA OFRENDA");
      }

      router.refresh();
      (e.target as HTMLFormElement).reset();
      setNickname("");
      setGeneratedAvatar(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "SYSTEM ERROR");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-500/10 border border-red-500/50 p-4 font-mono text-xs text-red-400">
          [ERROR]: {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="nickname" className="block text-xs font-mono text-cyber-cyan mb-2 uppercase tracking-widest">
            Tu Nombre *
          </label>
          <input
            type="text"
            id="nickname"
            name="nickname"
            required
            maxLength={50}
            placeholder="Anónimo Digital"
            className="cyber-input"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-xs font-mono text-cyber-cyan mb-2 uppercase tracking-widest">
            Ofrenda (EUR) *
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            required
            min="0"
            step="0.01"
            max="100000"
            placeholder="0.00"
            className="cyber-input"
          />
        </div>
      </div>

      {/* Avatar Preview */}
      {generatedAvatar && (
        <div className="border border-cyber-border bg-cyber-panel/30 p-4 rounded-sm">
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 border border-cyber-cyan/30 rounded-sm overflow-hidden bg-cyber-panel">
              <Image
                src={generatedAvatar}
                alt="Avatar preview"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="flex-1">
              <p className="font-mono text-xs text-cyber-cyan mb-1">
                AVATAR GENERADO AUTOMÁTICAMENTE
              </p>
              <p className="font-mono text-[10px] text-cyber-muted">
                Este avatar será único para tu nombre. Puedes cambiarlo con una URL personalizada abajo.
              </p>
            </div>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="phrase" className="block text-xs font-mono text-cyber-cyan mb-2 uppercase tracking-widest">
            Frase Eterna *
        </label>
        <textarea
          id="phrase"
          name="phrase"
          required
          maxLength={200}
          rows={3}
          placeholder="Escribe algo para la posteridad..."
          className="cyber-input resize-none"
        />
        <div className="flex justify-end mt-1">
          <span className="text-[10px] text-cyber-muted font-mono">MAX_CHARS: 200</span>
        </div>
      </div>

      <div>
        <label htmlFor="imageUrl" className="block text-xs font-mono text-cyber-cyan mb-2 uppercase tracking-widest">
            Imagen URL <span className="text-cyber-muted normal-case">(Opcional - Sobrescribe el avatar generado)</span>
        </label>
        <input
          type="url"
          id="imageUrl"
          name="imageUrl"
          placeholder="https://..."
          className="cyber-input"
        />
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="cyber-button w-full"
        >
          {isSubmitting ? (
            <span className="animate-pulse">PROCESANDO...</span>
          ) : (
            "ENVIAR AL HALL"
          )}
        </button>
      </div>

      <div className="border-t border-cyber-border mt-6 pt-4 text-center">
        <p className="font-mono text-[10px] text-cyber-muted">
          &gt; SIMULACIÓN: TU EGO QUEDARÁ REGISTRADO, PERO TU DINERO ESTÁ A SALVO.
        </p>
      </div>
    </form>
  );
}
