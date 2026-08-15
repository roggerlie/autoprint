/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { Printer, Settings, Type, LayoutTemplate, Monitor } from 'lucide-react';

export default function App() {
  const [startNum, setStartNum] = useState(1);
  const [endNum, setEndNum] = useState(9);
  const [title1, setTitle1] = useState('NOMOR BANGKU');
  const [title2, setTitle2] = useState('WISUDAWAN/WISUDAWATI');
  const [fontFamily, setFontFamily] = useState('font-sans');
  const [padding, setPadding] = useState(4); // tailwind padding unit
  const [cardNumberScale, setCardNumberScale] = useState(7); // text-7xl etc
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [columns, setColumns] = useState(3);
  const [rows, setRows] = useState(3);
  
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  // Generate padded numbers e.g. 001, 002
  const generateNumbers = () => {
    const numbers = [];
    const end = Math.max(startNum, endNum);
    for (let i = startNum; i <= end; i++) {
      numbers.push(i.toString().padStart(3, '0'));
    }
    return numbers;
  };

  const numbers = generateNumbers();
  
  // Chunk into pages dynamically based on grid
  const itemsPerPage = columns * rows;
  const pages = [];
  for (let i = 0; i < numbers.length; i += itemsPerPage) {
    pages.push(numbers.slice(i, i + itemsPerPage));
  }

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col md:flex-row font-sans selection:bg-black selection:text-white">
      {/* Sidebar Controls - Hidden on Print */}
      <aside className="w-full md:w-80 bg-white border-r border-neutral-200 p-6 flex flex-col h-auto md:h-screen sticky top-0 overflow-y-auto print:hidden shadow-sm z-10">
        <div className="flex items-center gap-2 mb-8 text-neutral-900">
          <LayoutTemplate className="w-6 h-6" />
          <h1 className="text-xl font-bold tracking-tight">SeatPrint Pro</h1>
        </div>

        <div className="space-y-6">
          {/* Number Range */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-2">
              <Settings className="w-4 h-4" /> Rentang Nomor
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Mulai</label>
                <input
                  type="number"
                  min="1"
                  value={startNum}
                  onChange={(e) => setStartNum(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Hingga</label>
                <input
                  type="number"
                  min={startNum}
                  value={endNum}
                  onChange={(e) => setEndNum(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                />
              </div>
            </div>
            <p className="text-xs text-neutral-500">Menghasilkan {numbers.length} kartu ({pages.length} halaman)</p>
          </section>

          <hr className="border-neutral-100" />

          {/* Text Content */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-2">
              <Type className="w-4 h-4" /> Konten Teks
            </h2>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Baris 1</label>
              <input
                type="text"
                value={title1}
                onChange={(e) => setTitle1(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Baris 2</label>
              <input
                type="text"
                value={title2}
                onChange={(e) => setTitle2(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
              />
            </div>
          </section>

          <hr className="border-neutral-100" />

          {/* Style Customization */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-2">
              <LayoutTemplate className="w-4 h-4" /> Tampilan & Margin
            </h2>
            
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Jenis Font</label>
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
              >
                <option value="font-sans">Sans-serif (Modern, Bersih)</option>
                <option value="font-serif">Serif (Klasik, Formal)</option>
                <option value="font-mono">Monospace (Mesin Ketik)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1 flex justify-between">
                <span>Spasi Dalam (Padding)</span>
                <span className="font-mono">{padding}</span>
              </label>
              <input
                type="range"
                min="0"
                max="8"
                step="1"
                value={padding}
                onChange={(e) => setPadding(Number(e.target.value))}
                className="w-full accent-black"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1 flex justify-between">
                <span>Ukuran Angka</span>
                <span className="font-mono">{cardNumberScale}</span>
              </label>
              <input
                type="range"
                min="5"
                max="9"
                step="1"
                value={cardNumberScale}
                onChange={(e) => setCardNumberScale(Number(e.target.value))}
                className="w-full accent-black"
              />
            </div>
          </section>

          <hr className="border-neutral-100" />

          {/* Layout Controls */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-2">
              <Monitor className="w-4 h-4" /> Orientasi & Grid
            </h2>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Orientasi Kertas (A4)</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setOrientation('portrait')}
                  className={`flex-1 py-2 text-xs font-medium rounded-md border transition-all ${orientation === 'portrait' ? 'bg-black text-white border-black' : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-50'}`}
                >
                  Portrait
                </button>
                <button
                  onClick={() => setOrientation('landscape')}
                  className={`flex-1 py-2 text-xs font-medium rounded-md border transition-all ${orientation === 'landscape' ? 'bg-black text-white border-black' : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-50'}`}
                >
                  Landscape
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Jumlah Kolom</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={columns}
                  onChange={(e) => setColumns(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Jumlah Baris</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={rows}
                  onChange={(e) => setRows(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                />
              </div>
            </div>
          </section>
        </div>

        <div className="mt-auto pt-8">
          <button
            onClick={handlePrint}
            className="w-full bg-black hover:bg-neutral-800 text-white font-medium py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
          >
            <Printer className="w-5 h-5" />
            Cetak / Simpan PDF
          </button>
          <p className="text-center text-xs text-neutral-500 mt-3">
            Gunakan opsi "Save as PDF" di dialog cetak browser. Pastikan margin diset "None" atau "Default".
          </p>
        </div>
      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto print:p-0 print:overflow-visible">
        <div className="max-w-5xl mx-auto space-y-8 print:space-y-0">
          
          {/* Header Info (Screen only) */}
          <div className="flex items-center justify-between print:hidden bg-white p-4 rounded-lg border border-neutral-200 shadow-sm">
            <div>
              <h2 className="text-lg font-bold text-neutral-900">Pratinjau Kertas (A4)</h2>
              <p className="text-sm text-neutral-500">Tampilan sesungguhnya saat dicetak.</p>
            </div>
            <div className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-full">
              {pages.length} Halaman
            </div>
          </div>

          {/* Render Pages */}
          <div ref={printRef} className="print-container print:w-full print:m-0 print:p-0">
            <style>
              {`
                @media print {
                  @page {
                    size: A4 ${orientation};
                    margin: 0;
                  }
                  body, html, #root {
                    margin: 0 !important;
                    padding: 0 !important;
                    background: white !important;
                  }
                }
              `}
            </style>
            {pages.map((pageNumbers, pageIndex) => (
              <div 
                key={pageIndex} 
                className={`
                  bg-white shadow-md mx-auto mb-8 
                  ${orientation === 'portrait' ? 'w-[210mm] h-[297mm]' : 'w-[297mm] h-[210mm]'}
                  p-[10mm] flex flex-col
                  print:m-0 print:shadow-none print:w-full print:h-[98vh] print:max-w-full print:p-[5mm]
                `}
                style={{ pageBreakAfter: pageIndex < pages.length - 1 ? 'always' : 'auto', pageBreakInside: 'avoid' }}
              >
                {/* Dynamic Grid for Cards */}
                <div 
                  className="gap-2 h-full"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`
                  }}
                >
                  {pageNumbers.map((num) => (
                    <div 
                      key={num} 
                      className={`
                        border-[1.5px] border-black flex flex-col bg-white
                        ${fontFamily}
                      `}
                    >
                      {/* Top text section */}
                      <div className="border-b-[1.5px] border-black text-center py-2 px-1 bg-white shrink-0">
                        <div className="font-bold text-sm leading-tight uppercase tracking-tight text-black">{title1}</div>
                        <div className="font-medium text-[11px] leading-tight text-black">{title2}</div>
                      </div>
                      
                      {/* Bottom number section */}
                      <div className={`flex-1 flex items-center justify-center p-${padding} bg-white`}>
                        <span className="font-bold text-black tracking-tighter" style={{ fontSize: `${cardNumberScale * 0.75}rem`, lineHeight: 1 }}>
                          {num}
                        </span>
                      </div>
                    </div>
                  ))}
                  
                  {/* Fill empty slots if last page has < itemsPerPage items */}
                  {Array.from({ length: itemsPerPage - pageNumbers.length }).map((_, i) => (
                    <div key={`empty-${i}`} className="border-[1.5px] border-dashed border-neutral-300 opacity-30 flex items-center justify-center">
                      <span className="text-neutral-400 text-xs font-medium">Kosong</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
