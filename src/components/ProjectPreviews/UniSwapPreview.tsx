import React, { useState } from 'react';
import { ShoppingBag, Search, MessageSquare, ShieldCheck, Heart } from 'lucide-react';

export const UniSwapPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'BUY' | 'SELL'>('BUY');
  const [searchQuery, setSearchQuery] = useState('');
  const [liked, setLiked] = useState<number | null>(null);

  const sampleListings = [
    { id: 1, title: 'AI & ML Engineering Textbook (3rd Ed)', price: '₹450', category: 'Books', seller: 'Faculty Verified', tag: 'Academic' },
    { id: 2, title: 'Scientific Calculator fx-991EX', price: '₹600', category: 'Electronics', seller: 'BIT Student', tag: 'Gadgets' },
    { id: 3, title: 'Ergonomic Desk Chair', price: '₹1,200', category: 'Dorm Gear', seller: 'Hostel 4', tag: 'Furniture' },
  ];

  const filtered = sampleListings.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full rounded-3xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-6 flex flex-col gap-3.5 font-sans shadow-sm">
      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-xs font-mono font-bold shadow-md shadow-indigo-500/20">
            U
          </div>
          <span className="text-xs font-mono font-bold text-slate-800 tracking-wider">UniSwap Campus</span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-[10px] text-emerald-700 font-mono font-bold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>BIT Verified Network</span>
        </div>
      </div>

      {/* Action Toggle & Search */}
      <div className="flex flex-col sm:flex-row gap-2 items-center justify-between">
        <div className="flex p-1 rounded-xl bg-white border border-slate-200 w-full sm:w-auto shadow-inner">
          <button
            onClick={(e) => { e.stopPropagation(); setActiveTab('BUY'); }}
            className={`px-3 py-1 text-[11px] font-mono font-bold rounded-lg transition-all ${
              activeTab === 'BUY' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Explore Listings
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setActiveTab('SELL'); }}
            className={`px-3 py-1 text-[11px] font-mono font-bold rounded-lg transition-all ${
              activeTab === 'SELL' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Post Item
          </button>
        </div>

        <div className="relative w-full sm:w-48" onClick={(e) => e.stopPropagation()}>
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 shadow-sm"
          />
        </div>
      </div>

      {/* Grid of Mini Listings */}
      {activeTab === 'BUY' ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-1">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-300 transition-all flex flex-col justify-between group shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {item.category}
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); setLiked(liked === item.id ? null : item.id); }}
                    className="text-slate-400 hover:text-rose-500"
                  >
                    <Heart className={`w-3.5 h-3.5 ${liked === item.id ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>
                <h5 className="text-xs font-semibold text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h5>
              </div>

              <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-xs font-mono font-extrabold text-indigo-600">{item.price}</span>
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-[10px] font-mono font-bold text-indigo-700 transition-colors"
                >
                  <MessageSquare className="w-3 h-3" />
                  <span>Chat</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-6 rounded-2xl bg-white border border-dashed border-slate-300 flex flex-col items-center justify-center text-center">
          <ShoppingBag className="w-8 h-8 text-indigo-600 mb-2" />
          <h5 className="text-xs font-bold text-slate-800 font-mono">List a Campus Product</h5>
          <p className="text-[10px] text-slate-500 max-w-xs mt-1">
            Instantly broadcast to all Bannari Amman Institute students with campus verification.
          </p>
        </div>
      )}
    </div>
  );
};
