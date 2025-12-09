"use client";

import { useState } from "react";
import { generateAvatarUrl } from "@/lib/utils";
import Image from "next/image";

export default function TestAvatarPage() {
  const [nickname, setNickname] = useState("");
  const [generatedAvatar, setGeneratedAvatar] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<Array<{nickname: string, avatar: string}>>([]);

  const handleGenerate = () => {
    if (nickname.trim().length === 0) {
      alert("Por favor, escribe un nickname");
      return;
    }

    const avatarUrl = generateAvatarUrl(nickname.trim());
    setGeneratedAvatar(avatarUrl);
    
    // Add to test results
    setTestResults(prev => [...prev, { nickname: nickname.trim(), avatar: avatarUrl }]);
  };

  const handleTestMultiple = () => {
    const testNames = [
      "Usuario1",
      "Usuario2", 
      "TestUser",
      "Anónimo",
      "CyberPunk",
      "Neo",
      "Matrix",
      "HallMaster",
      "DigitalSoul",
      "VoidWalker"
    ];

    const results = testNames.map(name => ({
      nickname: name,
      avatar: generateAvatarUrl(name)
    }));

    setTestResults(results);
  };

  const handleClear = () => {
    setTestResults([]);
    setNickname("");
    setGeneratedAvatar(null);
  };

  return (
    <main className="min-h-screen bg-cyber-bg relative overflow-x-hidden p-8">
      <div className="scanlines" />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl text-cyber-cyan mb-2">AVATAR TEST SUITE</h1>
          <p className="font-mono text-sm text-cyber-muted">
            Sistema de validación de generación automática de avatares
          </p>
        </div>

        {/* Test Form */}
        <div className="cyber-card p-6 mb-8">
          <h2 className="font-display text-xl text-white mb-4">GENERAR AVATAR INDIVIDUAL</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-xs font-mono text-cyber-cyan mb-2 uppercase tracking-widest">
                Nickname
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Escribe un nickname..."
                className="cyber-input"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleGenerate();
                  }
                }}
              />
            </div>

            <div className="flex items-end gap-3">
              <button
                onClick={handleGenerate}
                className="cyber-button flex-1"
              >
                GENERAR
              </button>
              <button
                onClick={handleTestMultiple}
                className="cyber-button flex-1"
              >
                TEST MÚLTIPLE
              </button>
              <button
                onClick={handleClear}
                className="cyber-button-secondary flex-1"
              >
                LIMPIAR
              </button>
            </div>
          </div>

          {/* Preview */}
          {generatedAvatar && (
            <div className="border border-cyber-border bg-cyber-panel/30 p-4 rounded-sm">
              <div className="flex items-center gap-4">
                <div className="relative w-24 h-24 border border-cyber-cyan/30 rounded-sm overflow-hidden bg-cyber-panel">
                  <Image
                    src={generatedAvatar}
                    alt={`Avatar de ${nickname}`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex-1">
                  <p className="font-mono text-xs text-cyber-cyan mb-2">
                    AVATAR GENERADO PARA: <span className="text-white">{nickname}</span>
                  </p>
                  <p className="font-mono text-[10px] text-cyber-muted break-all">
                    URL: {generatedAvatar}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Test Results Grid */}
        {testResults.length > 0 && (
          <div className="cyber-card p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-display text-xl text-white">
                RESULTADOS DE PRUEBA ({testResults.length})
              </h2>
              <span className="font-mono text-xs text-cyber-cyan">
                Verificando unicidad...
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {testResults.map((result, index) => (
                <div
                  key={index}
                  className="border border-cyber-border bg-cyber-panel/30 p-3 rounded-sm hover:border-cyber-cyan/50 transition-colors"
                >
                  <div className="relative w-full aspect-square mb-2 border border-cyber-cyan/20 rounded-sm overflow-hidden bg-cyber-panel">
                    <Image
                      src={result.avatar}
                      alt={`Avatar de ${result.nickname}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <p className="font-mono text-xs text-cyber-cyan truncate text-center">
                    {result.nickname}
                  </p>
                  <p className="font-mono text-[8px] text-cyber-muted text-center mt-1 truncate">
                    #{index + 1}
                  </p>
                </div>
              ))}
            </div>

            {/* Uniqueness Check */}
            <div className="mt-6 pt-6 border-t border-cyber-border">
              <div className="font-mono text-xs text-cyber-cyan">
                <p className="mb-2">ANÁLISIS DE UNICIDAD:</p>
                <ul className="space-y-1 text-cyber-muted">
                  <li>
                    • Total de avatares generados: {testResults.length}
                  </li>
                  <li>
                    • URLs únicas: {
                      new Set(testResults.map(r => r.avatar)).size
                    } / {testResults.length}
                  </li>
                  <li>
                    • Nicknames únicos: {
                      new Set(testResults.map(r => r.nickname)).size
                    } / {testResults.length}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="cyber-card p-6 mt-8">
          <h3 className="font-display text-lg text-cyber-cyan mb-4">INSTRUCCIONES</h3>
          <div className="font-mono text-sm text-cyber-muted space-y-2">
            <p>1. Escribe un nickname y haz click en "GENERAR" para crear un avatar único</p>
            <p>2. Usa "TEST MÚLTIPLE" para generar 10 avatares de prueba automáticamente</p>
            <p>3. Verifica que cada nickname genera un avatar diferente</p>
            <p>4. El mismo nickname siempre generará el mismo avatar (determinístico)</p>
            <p>5. Los avatares usan diferentes estilos de DiceBear para máxima variedad</p>
          </div>
        </div>
      </div>
    </main>
  );
}

