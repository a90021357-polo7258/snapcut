import React, { useState } from 'react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';
import { Table, Check, ArrowRightLeft } from 'lucide-react';

export const FileCsvSpreadsheetViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'excel' | 'raw'>('excel');

  const rows = [
    { id: '1001', client: 'Acme Corp', item: 'Enterprise License', qty: '12', amount: '$14,400', status: 'PAID' },
    { id: '1002', client: 'Nexus AI', item: 'Media Pipeline', qty: '4', amount: '$9,600', status: 'PAID' },
    { id: '1003', client: 'HyperFlow', item: 'Web Export SDK', qty: '1', amount: '$3,200', status: 'PENDING' },
    { id: '1004', client: 'Starlight', item: 'Annual Maintenance', qty: '24', amount: '$18,000', status: 'PAID' },
  ];

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] p-4 flex flex-col justify-between"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 스위스 인더스트리얼 미니멀리즘 아카이브 마스터 배경 */}
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 2. 전면 스프레드시트 HUD 툴바 */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <Table className="h-3.5 w-3.5" />
          </div>
          <span className="font-mono text-xs font-bold text-white tracking-wide">
            MS-EXCEL .XLSX <span className="text-emerald-400 font-normal">[UTF-8 BOM]</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 bg-black/40 p-0.5 rounded-lg border border-white/10">
          <button
            onClick={() => setActiveTab('excel')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all ${
              activeTab === 'excel'
                ? 'bg-emerald-500 text-black shadow-xs'
                : 'text-white/60 hover:text-white'
            }`}
          >
            SPREADSHEET
          </button>
          <button
            onClick={() => setActiveTab('raw')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all ${
              activeTab === 'raw'
                ? 'bg-emerald-500 text-black shadow-xs'
                : 'text-white/60 hover:text-white'
            }`}
          >
            RAW CSV
          </button>
        </div>
      </div>

      {/* 3. 수식 입력줄 (Formula Bar) */}
      <div className="relative z-10 flex items-center gap-2 bg-black/50 border border-white/10 px-2.5 py-1 rounded-md font-mono text-[11px] text-white/80 my-2">
        <span className="text-emerald-400 font-bold">fx</span>
        <span className="text-white/30">|</span>
        <span className="text-white/90">=SUM(E2:E5) ➔ $45,200.00</span>
      </div>

      {/* 4. 메인 데이터 테이블 또는 RAW 뷰 */}
      <div className="relative z-10 flex-1 overflow-hidden rounded-xl border border-white/10 bg-black/40 backdrop-blur-md">
        {activeTab === 'excel' ? (
          <table className="w-full text-left font-mono text-[10.5px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-white/50 text-[9.5px]">
                <th className="py-1.5 px-2.5 font-bold">#</th>
                <th className="py-1.5 px-2">ORDER ID</th>
                <th className="py-1.5 px-2">CLIENT</th>
                <th className="py-1.5 px-2">PRODUCT</th>
                <th className="py-1.5 px-2 text-right">AMOUNT</th>
                <th className="py-1.5 px-2.5 text-center">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {rows.map((r, i) => (
                <tr key={r.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-1.5 px-2.5 text-white/40">{i + 1}</td>
                  <td className="py-1.5 px-2 text-emerald-400 font-bold">{r.id}</td>
                  <td className="py-1.5 px-2 font-medium">{r.client}</td>
                  <td className="py-1.5 px-2 text-white/60">{r.item}</td>
                  <td className="py-1.5 px-2 text-right font-bold text-white">{r.amount}</td>
                  <td className="py-1.5 px-2.5 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-1.5 py-0.2 text-[9px] font-bold text-emerald-300">
                      <Check className="h-2.5 w-2.5" />
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-3 font-mono text-[10px] text-emerald-300 leading-relaxed overflow-x-auto">
            <p className="text-white/40"># UTF-8 BOM Header: \xEF\xBB\xBF</p>
            <p>ORDER_ID,CLIENT,PRODUCT,QTY,AMOUNT,STATUS</p>
            <p>1001,Acme Corp,Enterprise License,12,$14400,PAID</p>
            <p>1002,Nexus AI,Media Pipeline,4,$9600,PAID</p>
            <p>1003,HyperFlow,Web Export SDK,1,$3200,PENDING</p>
            <p>1004,Starlight,Annual Maintenance,24,$18000,PAID</p>
          </div>
        )}
      </div>

      {/* 5. 하단 텔레메트리 바 */}
      <div className="relative z-10 flex items-center justify-between pt-2.5 text-white/50 font-mono text-[10px]">
        <span className="flex items-center gap-1">
          <ArrowRightLeft className="h-3 w-3 text-emerald-400" />
          <span>SAFE TYPE-CAST // FULL PRECISION</span>
        </span>
        <span className="text-emerald-400 font-bold">0.03s PARSED</span>
      </div>
    </div>
  );
};
