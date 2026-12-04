import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { useSchool } from '../context/SchoolContext';

export function FaqsPage() {
  const { bundle } = useSchool();
  const { faqs } = bundle;
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  const categories = ['All', ...Array.from(new Set(faqs.map((f) => f.category)))];

  const filtered = faqs.filter((faq) => {
    const matchesCat = selectedCategory === 'All' || faq.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <PageSEO
        title="Parent FAQs | Daffodils School, Inder Puri"
        description="Find answers to common parent questions about admissions, programmes, daycare, activities, documents, and fees at Daffodils School."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-18 border-b border-[#26354A]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-bold text-[#79B982]">Parent Information</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A]">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-[#26354A]/80">
            Search below for quick answers. Where specific timings or batch policies require confirmation, our office team is always happy to help directly.
          </p>

          <div className="relative">
            <Search className="w-5 h-5 text-[#26354A]/50 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              placeholder="Search questions (e.g. daycare, documents, fees, age)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search Parent FAQs"
              className="w-full rounded-2xl border border-[#26354A]/15 bg-white pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#26354A]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#26354A] text-white'
                    : 'bg-white text-[#26354A] border border-[#26354A]/10 hover:bg-[#FFD84D]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {filtered.length > 0 ? (
            filtered.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#26354A]/10 bg-[#FFF9EC] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <span className="text-xs font-bold text-[#FF9A62] block mb-0.5">{faq.category}</span>
                      <span className="font-display font-bold text-lg text-[#26354A]">{faq.question}</span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#26354A] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-base text-[#26354A]/85 leading-relaxed border-t border-[#26354A]/10 pt-4 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="rounded-3xl bg-[#FFF9EC] p-8 text-center border border-[#26354A]/10">
              <p className="text-sm text-[#26354A]/80">
                No matching questions found. Please{' '}
                <Link to="/contact" className="font-bold underline">
                  contact our team
                </Link>{' '}
                directly with your question.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
