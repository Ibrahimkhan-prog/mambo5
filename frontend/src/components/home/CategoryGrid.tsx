'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const categories = [
  {
    slug: 'pizzas',
    name: 'Pizzas',
    nameFr: 'Pizzas',
    desc: '15 varieties',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80',
  },
  {
    slug: 'sous-marins',
    name: 'Sous-Marins',
    nameFr: 'Sous-Marins',
    desc: '10" & 14"',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&q=80',
  },
  {
    slug: 'poutines',
    name: 'Poutines',
    nameFr: 'Poutines',
    desc: '8 varieties',
    image: 'https://res.cloudinary.com/dg68ssli8/image/upload/v1780591581/Canadian_Poutine_with_the_BEST_GRAVY_step_by_step_tips_tricks_nb3mwd.jpg',
  },
  {
    slug: 'burgers',
    name: 'Burgers',
    nameFr: 'Burgers',
    desc: 'from $5.95',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
  },
  {
    slug: 'fried-chicken',
    name: 'Fried Chicken',
    nameFr: 'Poulet Frit',
    desc: '2–30 pieces',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80',
  },
  {
    slug: 'italian',
    name: 'Italian',
    nameFr: 'Italien',
    desc: 'pasta & more',
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80',
  },
  {
    slug: 'salads',
    name: 'Salads',
    nameFr: 'Salades',
    desc: 'fresh daily',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
  },
  {
    slug: 'drinks',
    name: 'Drinks',
    nameFr: 'Boissons',
    desc: 'soft & energy',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80',
  },
];

function CategoryCard({ cat }: { cat: typeof categories[0] }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <Link href={`/menu?category=${cat.slug}`} style={{ textDecoration: 'none' }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          borderRadius: 18,
          overflow: 'hidden',
          background: 'white',
          border: `2px solid ${hovered ? '#8B1A1A' : '#F3F4F6'}`,
          boxShadow: hovered ? '0 12px 32px rgba(139,26,26,0.15)' : '0 2px 8px rgba(0,0,0,0.05)',
          transform: hovered ? 'translateY(-5px)' : 'translateY(0)',
          transition: 'all 0.3s cubic-bezier(0.34, 1.2, 0.64, 1)',
          cursor: 'pointer',
        }}
      >
        {/* Image */}
        <div style={{ position: 'relative', width: '100%', paddingTop: '72%', overflow: 'hidden', background: '#FFF8F0' }}>
          {!imgError ? (
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 15vw"
              style={{
                objectFit: 'cover',
                transform: hovered ? 'scale(1.08)' : 'scale(1)',
                transition: 'transform 0.5s ease',
              }}
              onError={() => setImgError(true)}
            />
          ) : (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>
              🍽️
            </div>
          )}
          {/* Gradient overlay */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: hovered
              ? 'linear-gradient(to top, rgba(139,26,26,0.5) 0%, transparent 60%)'
              : 'linear-gradient(to top, rgba(0,0,0,0.25) 0%, transparent 60%)',
            transition: 'background 0.3s ease',
          }} />
        </div>

        {/* Text */}
        <div style={{ padding: '12px 14px 14px', textAlign: 'center' }}>
          <div style={{
            fontWeight: 700,
            color: hovered ? '#8B1A1A' : '#1A0A00',
            fontSize: 13,
            marginBottom: 2,
            transition: 'color 0.2s ease',
          }}>
            {cat.name}
          </div>
          <div style={{ fontSize: 11, color: '#9CA3AF' }}>{cat.nameFr}</div>
          <div style={{
            display: 'inline-block',
            marginTop: 6,
            fontSize: 10,
            fontWeight: 600,
            color: hovered ? '#8B1A1A' : '#6B7280',
            background: hovered ? 'rgba(139,26,26,0.08)' : '#F9FAFB',
            borderRadius: 100,
            padding: '3px 10px',
            transition: 'all 0.2s ease',
          }}>
            {cat.desc}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function CategoryGrid() {
  return (
    <section style={{ padding: 'clamp(48px,8vw,80px) 20px', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(139,26,26,0.07)',
            border: '1px solid rgba(139,26,26,0.12)',
            borderRadius: 100,
            padding: '6px 18px',
            marginBottom: 14,
          }}>
            <span style={{ fontSize: 14 }}>🍽️</span>
            <span style={{ color: '#8B1A1A', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Our Menu / Notre Menu
            </span>
          </div>
          <h2 style={{
            fontSize: 'clamp(1.6rem,5vw,2.4rem)',
            fontWeight: 800,
            color: '#1A0A00',
            marginBottom: 10,
            letterSpacing: '-0.02em',
          }}>
            What Are You Craving?
          </h2>
          <p style={{ color: '#6B7280', fontSize: 15, maxWidth: 480, margin: '0 auto', lineHeight: 1.6 }}>
            From crispy pizza to classic poutine — something for everyone.
            <br />
            <span style={{ fontSize: 13, color: '#9CA3AF' }}>De la pizza croustillante à la poutine classique.</span>
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: 16,
        }}>
          {categories.map(cat => (
            <CategoryCard key={cat.slug} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}