import React, { useState } from 'react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';
import { ShieldCheck, Folder, FileCode, FileText, Lock } from 'lucide-react';

export const FileArchiveTreeViewer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<string>('manifest.json');

  const tree = [
    { name: 'src/main.ts', size: '14.2 KB', crc: '0x9A4F82B1', type: 'code' },
    { name: 'manifest.json', size: '2.1 KB', crc: '0x4C12E8D9', type: 'json' },
    { name: 'contracts/nda_signed.pdf', size: '1.8 MB', crc: '0x7E33FA10', type: 'doc' },
    { name: 'keys/tls_pubkey.pem', size: '512 B', crc: '0xF001D4A2', type: 'key' },
  ];

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] p-4 flex flex-col justify-between"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 스위스 인더스트리얼 미니멀리즘 아카이브 마스터 배경 */}
      <SnapCutArchiveMotionBackground mode="vault" />

      {/* 2. 전면 아카이브 볼트 툴바 */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-orange-500/20 text-[#FF4200] border border-[#FF4200]/30">
            <Lock className="h-3.5 w-3.5" />
          </div>
          <span className="font-mono text-xs font-bold text-white tracking-wide">
            AES-256 ENCRYPTED ARCHIVE <span className="text-[#FF4200] font-normal">[CRC-32 PASS]</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>AUTO-DELETE ~1H</span>
        </div>
      </div>

      {/* 3. 아카이브 파일 트리 & 인스펙터 덱 */}
      <div className="relative z-10 flex-1 my-2 overflow-hidden rounded-xl border border-white/10 bg-black/50 p-2.5 backdrop-blur-md font-mono">
        <div className="text-[10px] text-white/50 border-b border-white/10 pb-1.5 mb-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Folder className="h-3.5 w-3.5 text-[#FF4200]" />
            archive_vault_signed.zip (2.4 MB)
          </span>
          <span className="text-[#FF4200]">AES-256 CTR</span>
        </div>
        <div className="space-y-1">
          {tree.map((f) => (
            <div
              key={f.name}
              onClick={() => setSelectedFile(f.name)}
              className={`flex items-center justify-between p-1.5 rounded-lg cursor-pointer transition-all text-[10.5px] ${
                selectedFile === f.name
                  ? 'bg-white/10 text-white border border-white/15'
                  : 'text-white/70 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                {f.type === 'code' ? (
                  <FileCode className="h-3.5 w-3.5 text-sky-400" />
                ) : (
                  <FileText className="h-3.5 w-3.5 text-amber-400" />
                )}
                <span>{f.name}</span>
              </div>
              <div className="flex items-center gap-3 text-[9.5px]">
                <span className="text-white/40">{f.size}</span>
                <span className="text-emerald-400 font-bold">{f.crc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 하단 텔레메트리 바 */}
      <div className="relative z-10 flex items-center justify-between pt-1 border-t border-white/10 text-white/50 font-mono text-[10px]">
        <span className="flex items-center gap-1">
          <span>SHA-256 INTEGRITY VERIFIED</span>
        </span>
        <span className="text-[#FF4200] font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};
