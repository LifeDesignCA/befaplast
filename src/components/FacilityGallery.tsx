"use client";

import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { assetUrl } from "@/lib/assets";

export interface GalleryPhoto {
  src: string;
  caption: string;
  tag: string;
}

interface FacilityGalleryProps {
  featured: GalleryPhoto[];
  grid: GalleryPhoto[];
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function FacilityGallery({
  featured,
  grid,
  eyebrow,
  title,
  subtitle,
}: FacilityGalleryProps) {
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#059669]">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0F2942] tracking-tight">
            {title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            {subtitle}
          </p>
        </div>

        {/* 3 Large Full-Width Editorial Feature Photos (Clayens Morocco signature) */}
        <div className="space-y-10">
          {featured.map((photo) => (
            <figure
              key={photo.caption}
              className="group cursor-pointer"
              onClick={() => setLightbox(photo)}
            >
              <div className="relative overflow-hidden rounded-xl border border-slate-200/80 shadow-md bg-slate-100 aspect-[16/9]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(photo.src)}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute top-4 start-4 rounded-md bg-white/90 backdrop-blur-sm px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#047857] shadow-xs">
                  {photo.tag}
                </div>
                <div className="absolute bottom-4 end-4 w-9 h-9 rounded-full bg-white/90 text-[#062019] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
              <figcaption className="mt-2.5 text-center text-xs sm:text-sm text-slate-500 font-medium">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 3-Column Photo Mosaic Grid (Clayens Morocco signature) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {grid.map((photo) => (
            <button
              key={`${photo.src}-${photo.caption}`}
              type="button"
              onClick={() => setLightbox(photo)}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 text-start cursor-pointer shadow-xs hover:shadow-md transition-all"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(photo.src)}
                alt={photo.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062019]/85 via-[#062019]/40 to-transparent p-3.5 translate-y-1 group-hover:translate-y-0 transition-transform">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#6EE7B7]">
                  {photo.tag}
                </p>
                <p className="text-xs font-semibold text-white line-clamp-1">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Fermer"
              className="absolute top-3 end-3 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#059669] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-slate-950 max-h-[75vh] flex items-center justify-center overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(lightbox.src)}
                alt={lightbox.caption}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="px-6 py-4 bg-white flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#059669]">
                  {lightbox.tag}
                </p>
                <p className="text-sm font-semibold text-[#0F2942]">
                  {lightbox.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
