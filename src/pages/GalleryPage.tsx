import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { StoryImage } from '../components/DaffodilArt';
import { useSchool } from '../context/SchoolContext';
import type { GalleryMedia } from '../types/school';

export function GalleryPage() {
  const { bundle } = useSchool();
  const { galleryCategories, galleryMedia } = bundle;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryMedia | null>(null);

  const visibleItems =
    selectedCategory === 'all'
      ? galleryMedia
      : galleryMedia.filter((m) => m.category_id === selectedCategory);

  return (
    <>
      <PageSEO
        title="Campus & Activity Gallery | Daffodils School, Inder Puri"
        description="Browse classroom moments, art & creativity, celebrations, music & dance, and sports previews at Daffodils School, Inder Puri."
      />

      <section className="bg-[#FFF9EC] py-14 sm:py-18 border-b border-[#26354A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-bold text-[#FF9A62]">Memories &amp; Moments</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#26354A]">
            Daffodils Gallery
          </h1>
          <p className="text-base text-[#26354A]/80 max-w-3xl leading-relaxed">
            Explore illustrative campus previews and authentic school photographs published by Daffodils management.
          </p>
          <div className="bg-white rounded-2xl p-4 border border-[#26354A]/10 flex items-start gap-3 max-w-3xl">
            <ShieldCheck className="w-5 h-5 text-[#79B982] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#26354A]/80">
              <strong>Child Privacy Commitment:</strong> Identifiable photographs or videos of children are published only after obtaining parent or guardian consent, without displaying children&apos;s personal details, and can be removed immediately by administrators.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#26354A] text-white'
                  : 'bg-[#FFF9EC] text-[#26354A] hover:bg-[#FFD84D]/30'
              }`}
            >
              All Categories
            </button>
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#26354A] text-white'
                    : 'bg-[#FFF9EC] text-[#26354A] hover:bg-[#FFD84D]/30'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {visibleItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleItems.map((item) => {
                const catName = galleryCategories.find((c) => c.id === item.category_id)?.name || 'Campus';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group text-left rounded-3xl overflow-hidden border border-[#26354A]/10 bg-[#FFF9EC] flex flex-col cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                      {item.media_type === 'video' ? (
                        <video
                          src={item.media_url}
                          className="w-full h-full object-cover"
                          muted
                          playsInline
                        />
                      ) : (
                        <StoryImage
                          src={item.media_url}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          fallbackTitle={item.title}
                        />
                      )}
                    </div>
                    <div className="p-5 space-y-1.5">
                      <p className="text-xs font-bold text-[#26354A]/60">
                        {catName} · {item.event_label || (item.is_authentic_photo ? 'School Photo' : 'Illustrative Preview')}
                      </p>
                      <h2 className="font-display font-bold text-xl text-[#26354A]">{item.title}</h2>
                      {item.caption && <p className="text-xs sm:text-sm text-[#26354A]/75">{item.caption}</p>}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl bg-[#FFF9EC] p-10 text-center border border-[#26354A]/10">
              <p className="text-sm text-[#26354A]/80">
                No published media in this category yet. Administrators can upload consent-verified photos from the Admin Dashboard.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#26354A]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden border border-[#26354A]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#26354A]/10">
              <div>
                <p className="text-xs font-bold text-[#FF9A62]">
                  {lightboxItem.event_label || (lightboxItem.is_authentic_photo ? 'School Photograph' : 'Illustrative Preview')}
                </p>
                <h3 className="font-display font-bold text-xl text-[#26354A]">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-xl bg-[#FFF9EC] flex items-center justify-center text-[#26354A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#FFF9EC] max-h-[70vh] flex items-center justify-center overflow-hidden">
              {lightboxItem.media_type === 'video' ? (
                <video src={lightboxItem.media_url} controls className="max-h-[70vh] w-auto" />
              ) : (
                <img
                  src={lightboxItem.media_url}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto object-contain"
                />
              )}
            </div>
            {lightboxItem.caption && (
              <div className="px-6 py-4 text-sm text-[#26354A]/80">{lightboxItem.caption}</div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
