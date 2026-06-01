'use client';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';

export default function LocationSection() {
  return (
    <section style={{ padding: 'clamp(40px,8vw,72px) 20px', background: 'white' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.5rem,5vw,2.25rem)', fontWeight: 800, color: '#1A0A00', marginBottom: 32, textAlign: 'center' }}>Find Us in Hochelaga</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                { icon: <MapPin size={18} color="#8B1A1A" />, title: 'Address', lines: ['3583, Boul. St-Catherine Est', '(Près Joliette)', 'Montréal, QC'] },
                { icon: <Phone size={18} color="#8B1A1A" />, title: 'Phone', lines: ['514-374-3833'] },
                { icon: <Clock size={18} color="#8B1A1A" />, title: 'Hours', lines: ['Mon–Thu: 10:00am – 1:00am', 'Fri–Sat: 10:00am – 2:00am', 'Sunday: 11:00am – 1:00am'] },
              ].map(item => (
                <div key={item.title} style={{ display: 'flex', gap: 14 }}>
                  <div style={{ width: 42, height: 42, background: 'rgba(139,26,26,0.08)', borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: '#1A0A00', marginBottom: 3, fontSize: 14 }}>{item.title}</div>
                    {item.lines.map(l => <div key={l} style={{ color: '#6B7280', fontSize: 14 }}>{l}</div>)}
                  </div>
                </div>
              ))}
              <a href="https://wa.me/15143743833" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#25D366', color: 'white', padding: '12px 20px', borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: 'none', width: 'fit-content', boxShadow: '0 4px 12px rgba(37,211,102,0.25)' }}>
                <MessageCircle size={16} /> Order via WhatsApp
              </a>
            </div>
          </div>

          <div style={{ background: '#FFF8F0', borderRadius: 20, overflow: 'hidden', border: '2px solid #e8ddd0', minHeight: 300 }}>
            <iframe
              title="Mambo 5 Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2796.7!2d-73.542!3d45.549!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPizza+Mambo+5+Montreal!5e0!3m2!1sen!2sca!4v1"
              width="100%" height="300" style={{ border: 0, display: 'block' }} allowFullScreen loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
