/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { Printer, Settings, Type, LayoutTemplate, Monitor, FileText, Check } from 'lucide-react';

type PaperKey = 'a4' | 'letter' | 'legal' | 'f4';

interface PaperConfig {
  id: PaperKey;
  name: string;
  dimensions: string;
  widthMm: number;
  heightMm: number;
  cssSize: string;
}

const PAPER_SIZES: Record<PaperKey, PaperConfig> = {
  a4: {
    id: 'a4',
    name: 'A4',
    dimensions: '210 × 297 mm',
    widthMm: 210,
    heightMm: 297,
    cssSize: 'A4',
  },
  letter: {
    id: 'letter',
    name: 'Letter',
    dimensions: '215.9 × 279.4 mm',
    widthMm: 215.9,
    heightMm: 279.4,
    cssSize: 'letter',
  },
  legal: {
    id: 'legal',
    name: 'Legal',
    dimensions: '215.9 × 355.6 mm',
    widthMm: 215.9,
    heightMm: 355.6,
    cssSize: 'legal',
  },
  f4: {
    id: 'f4',
    name: 'F4 / Folio',
    dimensions: '215 × 330 mm',
    widthMm: 215,
    heightMm: 330,
    cssSize: '215mm 330mm',
  },
};

export default function App() {
  const [paperSize, setPaperSize] = useState<PaperKey>('a4');
  const [startNum, setStartNum] = useState(1);
  const [endNum, setEndNum] = useState(9);
  const [digitCount, setDigitCount] = useState(3);
  const [prefix, setPrefix] = useState('');
  const [suffix, setSuffix] = useState('');
  const [title1, setTitle1] = useState('NOMOR BANGKU');
  const [title2, setTitle2] = useState('WISUDAWAN/WISUDAWATI');
  const [fontFamily, setFontFamily] = useState('font-sans');
  const [padding, setPadding] = useState(4); // tailwind padding unit
  const [cardNumberScale, setCardNumberScale] = useState(7); // scale multiplier
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [columns, setColumns] = useState(3);
  const [rows, setRows] = useState(3);
  const [borderStyle, setBorderStyle] = useState<'solid' | 'dashed'>('solid');
  const [printMode, setPrintMode] = useState<'grid' | 'cover' | 'both'>('grid');
  const [coverNumber, setCoverNumber] = useState('000');
  
  const printRef = useRef<HTMLDivElement>(null);

  const selectedPaper = PAPER_SIZES[paperSize];

  const handlePrint = () => {
    window.print();
  };

  // Generate padded numbers e.g. 001, 002 with prefix and suffix
  const generateNumbers = () => {
    const numbers = [];
    const end = Math.max(startNum, endNum);
    for (let i = startNum; i <= end; i++) {
      const rawNum = digitCount > 0 ? i.toString().padStart(digitCount, '0') : i.toString();
      numbers.push(`${prefix}${rawNum}${suffix}`);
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

  // Calculate pixel-perfect mm width/height for preview
  const previewWidth = orientation === 'portrait' ? `${selectedPaper.widthMm}mm` : `${selectedPaper.heightMm}mm`;
  const previewHeight = orientation === 'portrait' ? `${selectedPaper.heightMm}mm` : `${selectedPaper.widthMm}mm`;

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col md:flex-row font-sans selection:bg-black selection:text-white">
      {/* Sidebar Controls - Hidden on Print */}
      <aside className="w-full md:w-88 bg-white border-r border-neutral-200 p-6 flex flex-col h-auto md:h-screen sticky top-0 overflow-y-auto print:hidden shadow-sm z-10">
        <div className="flex items-center gap-2 mb-6 text-neutral-900">
          <div className="p-2 bg-black text-white rounded-lg">
            <LayoutTemplate className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight leading-tight">SeatPrint Pro</h1>
            <p className="text-xs text-neutral-500">Generator Cetak Nomor Siap Pakai</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Paper Size Setting */}
          <section className="space-y-3">
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" /> Ukuran Kertas (Paper Size)
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(PAPER_SIZES) as PaperKey[]).map((key) => {
                const item = PAPER_SIZES[key];
                const isSelected = paperSize === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPaperSize(key)}
                    className={`p-2.5 rounded-lg border text-left transition-all relative ${
                      isSelected
                        ? 'border-black bg-neutral-900 text-white shadow-sm'
                        : 'border-neutral-200 bg-neutral-50 hover:bg-neutral-100 text-neutral-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">{item.name}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span className={`text-[10px] block mt-0.5 ${isSelected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                      {item.dimensions}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <hr className="border-neutral-100" />

          {/* Orientation & Grid Layout */}
          <section className="space-y-3">
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5" /> Orientasi & Tata Letak Grid
            </h2>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">Orientasi Kertas</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setOrientation('portrait')}
                  className={`py-2 px-3 text-xs font-medium rounded-lg border transition-all flex items-center justify-center gap-1.5 ${
                    orientation === 'portrait'
                      ? 'bg-black text-white border-black shadow-sm'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  <span className="inline-block w-2.5 h-3.5 border border-current rounded-[1px]" />
                  Portrait
                </button>
                <button
                  type="button"
                  onClick={() => setOrientation('landscape')}
                  className={`py-2 px-3 text-xs font-medium rounded-lg border transition-all flex items-center justify-center gap-1.5 ${
                    orientation === 'landscape'
                      ? 'bg-black text-white border-black shadow-sm'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  <span className="inline-block w-3.5 h-2.5 border border-current rounded-[1px]" />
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
                  className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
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
                  className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                />
              </div>
            </div>
            <p className="text-[11px] text-neutral-500">
              Kapasitas: <strong className="text-neutral-700">{itemsPerPage} kartu</strong> per lembar ({columns}×{rows})
            </p>
          </section>

          <hr className="border-neutral-100" />

          {/* Number Range & Format */}
          <section className="space-y-3">
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
              <Settings className="w-3.5 h-3.5" /> Rentang & Format Nomor
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Nomor Mulai</label>
                <input
                  type="number"
                  min="0"
                  value={startNum}
                  onChange={(e) => setStartNum(Number(e.target.value))}
                  className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Nomor Hingga</label>
                <input
                  type="number"
                  min={startNum}
                  value={endNum}
                  onChange={(e) => setEndNum(Number(e.target.value))}
                  className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <div>
                <label className="block text-[11px] font-medium text-neutral-600 mb-1">Awalan (Prefix)</label>
                <input
                  type="text"
                  placeholder="e.g. A-"
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-neutral-600 mb-1">Digit (001)</label>
                <select
                  value={digitCount}
                  onChange={(e) => setDigitCount(Number(e.target.value))}
                  className="w-full px-2 py-1.5 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                >
                  <option value={0}>Polos (1)</option>
                  <option value={2}>2 Digit (01)</option>
                  <option value={3}>3 Digit (001)</option>
                  <option value={4}>4 Digit (0001)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-neutral-600 mb-1">Akhiran (Suffix)</label>
                <input
                  type="text"
                  placeholder="e.g. VIP"
                  value={suffix}
                  onChange={(e) => setSuffix(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                />
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-neutral-100">
              <label className="block text-[11px] font-bold text-neutral-800 mb-2 uppercase tracking-wider">Mode Cetak (Print Mode)</label>
              <select
                value={printMode}
                onChange={(e) => setPrintMode(e.target.value as any)}
                className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black mb-3"
              >
                <option value="grid">Cetak Grid Nomor (Normal)</option>
                <option value="both">Cetak Cover & Grid Nomor</option>
                <option value="cover">Cetak Halaman Cover Saja</option>
              </select>

              {printMode !== 'grid' && (
                <div>
                  <label className="block text-[11px] font-medium text-neutral-600 mb-1">Angka/Teks Halaman Cover</label>
                  <input
                    type="text"
                    value={coverNumber}
                    onChange={(e) => setCoverNumber(e.target.value)}
                    placeholder="Contoh: 000, VIP, A1"
                    className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              )}
            </div>

            <p className="text-[11px] text-neutral-500">
              Total: <strong className="text-neutral-700">{printMode !== 'cover' ? numbers.length : 0} kartu</strong> ({(printMode !== 'cover' ? pages.length : 0) + (printMode !== 'grid' ? 1 : 0)} lembar {selectedPaper.name})
            </p>
          </section>

          <hr className="border-neutral-100" />

          {/* Text Content */}
          <section className="space-y-3">
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5" /> Konten Teks Header Kartu
            </h2>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Teks Baris 1 (Utama)</label>
              <input
                type="text"
                value={title1}
                onChange={(e) => setTitle1(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Teks Baris 2 (Sub-judul)</label>
              <input
                type="text"
                value={title2}
                onChange={(e) => setTitle2(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
              />
            </div>
          </section>

          <hr className="border-neutral-100" />

          {/* Style Customization */}
          <section className="space-y-3">
            <h2 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
              <LayoutTemplate className="w-3.5 h-3.5" /> Gaya Font & Garis Potong
            </h2>
            
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Pilihan Tipografi (Font)</label>
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
              >
                <option value="font-sans">Sans-serif (Modern, Tebal & Jelas)</option>
                <option value="font-serif">Serif (Klasik, Formal / Wisuda)</option>
                <option value="font-mono">Monospace (Tegas & Rata)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Garis Pembatas / Potong</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setBorderStyle('solid')}
                  className={`py-1.5 text-xs font-medium rounded-lg border transition-all ${
                    borderStyle === 'solid' ? 'bg-black text-white border-black' : 'bg-white text-neutral-700 border-neutral-200'
                  }`}
                >
                  Garis Solid (Tegas)
                </button>
                <button
                  type="button"
                  onClick={() => setBorderStyle('dashed')}
                  className={`py-1.5 text-xs font-medium rounded-lg border transition-all ${
                    borderStyle === 'dashed' ? 'bg-black text-white border-black' : 'bg-white text-neutral-700 border-neutral-200'
                  }`}
                >
                  Garis Putus (Gunting)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1 flex justify-between">
                <span>Ukuran Skala Angka</span>
                <span className="font-mono text-neutral-500">{cardNumberScale}</span>
              </label>
              <input
                type="range"
                min="4"
                max="9"
                step="1"
                value={cardNumberScale}
                onChange={(e) => setCardNumberScale(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1 flex justify-between">
                <span>Padding Dalam Nomor</span>
                <span className="font-mono text-neutral-500">{padding}</span>
              </label>
              <input
                type="range"
                min="0"
                max="8"
                step="1"
                value={padding}
                onChange={(e) => setPadding(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>
          </section>
        </div>

        <div className="mt-6 pt-4 border-t border-neutral-200 sticky bottom-0 bg-white">
          <button
            type="button"
            onClick={handlePrint}
            className="w-full bg-black hover:bg-neutral-800 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Cetak / Simpan PDF ({selectedPaper.name})
          </button>
          <p className="text-center text-[11px] text-neutral-400 mt-2 leading-relaxed">
            Pilih opsi <strong>"Save as PDF"</strong> di dialog print. Pastikan <strong>Paper Size</strong> diatur ke <strong>{selectedPaper.name}</strong> dan <strong>Margins: None</strong>.
          </p>
        </div>
      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto print:p-0 print:overflow-visible">
        <div className="max-w-6xl mx-auto space-y-6 print:space-y-0">
          
          {/* Header Info (Screen only) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden bg-white p-4 rounded-xl border border-neutral-200 shadow-xs">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-neutral-900">
                  Pratinjau Kertas: {selectedPaper.name} ({orientation === 'portrait' ? 'Portrait' : 'Landscape'})
                </h2>
                <span className="px-2 py-0.5 text-xs font-semibold bg-neutral-100 text-neutral-800 rounded-md">
                  {selectedPaper.dimensions}
                </span>
              </div>
              <p className="text-xs text-neutral-500 mt-0.5">
                Grid: {columns} Kolom × {rows} Baris ({itemsPerPage} kartu per lembar) • Desain presisi siap potong
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 bg-neutral-900 text-white text-xs font-medium rounded-lg shadow-xs">
                {(printMode !== 'cover' ? pages.length : 0) + (printMode !== 'grid' ? 1 : 0)} Halaman Siap Cetak
              </span>
            </div>
          </div>

          {/* Render Pages */}
          <div ref={printRef} className="print-container print:w-full print:m-0 print:p-0">
            <style>
              {`
                @media print {
                  @page {
                    size: ${selectedPaper.cssSize} ${orientation};
                    margin: 0;
                  }
                  body, html, #root {
                    margin: 0 !important;
                    padding: 0 !important;
                    background: white !important;
                    width: 100% !important;
                    height: 100% !important;
                  }
                }
              `}
            </style>
            
            {/* Optional Full Cover Page */}
            {printMode !== 'grid' && (
              <div 
                className="bg-white shadow-md mx-auto mb-8 print:mb-0 p-[8mm] flex flex-col print:m-0 print:shadow-none print:w-full print:h-[98vh] print:max-w-full print:p-[5mm] transition-all"
                style={{ 
                  width: previewWidth,
                  minHeight: previewHeight,
                  height: previewHeight,
                  pageBreakAfter: (printMode === 'both' && pages.length > 0) ? 'always' : 'auto', 
                  pageBreakInside: 'avoid' 
                }}
              >
                <div className="h-full">
                  <div className={`h-full border-[2.5px] ${borderStyle === 'dashed' ? 'border-dashed' : 'border-solid'} border-black flex flex-col bg-white overflow-hidden ${fontFamily}`}>
                    <div className="border-b-[2.5px] border-black text-center py-6 px-4 bg-white shrink-0">
                      <div className="font-bold text-4xl sm:text-5xl md:text-6xl leading-tight uppercase tracking-tight text-black">{title1}</div>
                      <div className="font-medium text-2xl sm:text-3xl md:text-4xl leading-tight text-black mt-3">{title2}</div>
                    </div>
                    <div className={`flex-1 flex items-center justify-center p-${padding} bg-white`}>
                      <span 
                        className="font-bold text-black tracking-tighter select-none text-center" 
                        style={{ 
                          fontSize: `${cardNumberScale * 2.5}rem`, 
                          lineHeight: 1 
                        }}
                      >
                        {coverNumber}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {printMode !== 'cover' && pages.map((pageNumbers, pageIndex) => (
              <div 
                key={pageIndex} 
                className="bg-white shadow-md mx-auto mb-8 print:mb-0 p-[8mm] flex flex-col print:m-0 print:shadow-none print:w-full print:h-[98vh] print:max-w-full print:p-[5mm] transition-all"
                style={{ 
                  width: previewWidth,
                  minHeight: previewHeight,
                  height: previewHeight,
                  pageBreakAfter: pageIndex < pages.length - 1 ? 'always' : 'auto', 
                  pageBreakInside: 'avoid' 
                }}
              >
                {/* Dynamic Grid for Cards */}
                <div 
                  className="gap-2.5 h-full"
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
                        border-[1.5px] ${borderStyle === 'dashed' ? 'border-dashed' : 'border-solid'} border-black flex flex-col bg-white overflow-hidden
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
                        <span 
                          className="font-bold text-black tracking-tighter select-none" 
                          style={{ 
                            fontSize: `${cardNumberScale * 0.75}rem`, 
                            lineHeight: 1 
                          }}
                        >
                          {num}
                        </span>
                      </div>
                    </div>
                  ))}
                  
                  {/* Fill empty slots if last page has < itemsPerPage items */}
                  {Array.from({ length: itemsPerPage - pageNumbers.length }).map((_, i) => (
                    <div key={`empty-${i}`} className="border-[1.5px] border-dashed border-neutral-300 opacity-40 flex items-center justify-center">
                      <span className="text-neutral-400 text-xs font-medium">Slot Kosong</span>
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
