'use client';
import { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingCart, Clock, Flame } from 'lucide-react';
import { MenuItem, MenuItemVariant, SelectedAddon } from '@/types';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';

interface Props { item: MenuItem; onClose: () => void; }

export default function MenuItemModal({ item, onClose }: Props) {
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<MenuItemVariant | null>(item.variants?.[0] || null);
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);
  const [instructions, setInstructions] = useState('');
  const addItem = useCartStore(s => s.addItem);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const basePrice = selectedVariant ? Number(selectedVariant.price) : Number(item.base_price);
  const addonTotal = selectedAddons.reduce((s, a) => s + a.price, 0);
  const unitPrice = basePrice + addonTotal;
  const total = unitPrice * qty;

  const toggleAddon = (addon: { id: number; name: string; price: number }) => {
    setSelectedAddons(prev =>
      prev.find(a => a.id === addon.id)
        ? prev.filter(a => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const handleAdd = () => {
    addItem({
      menu_item_id: item.id,
      variant_id: selectedVariant?.id,
      quantity: qty,
      unit_price: unitPrice,
      selected_addons: selectedAddons,
      special_instructions: instructions,
      name: item.name,
      name_fr: item.name_fr,
      image_url: item.image_url,
      variant_name: selectedVariant?.name,
    });
    toast.success(`${item.name} added to cart! 🛒`);
    onClose();
  };

  return (
    <div style={{position:'fixed',inset:0,zIndex:1000,display:'flex',alignItems:'flex-end',justifyContent:'center',background:'rgba(0,0,0,0.6)',backdropFilter:'blur(4px)'}}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{background:'white',borderRadius:'24px 24px 0 0',width:'100%',maxWidth:560,maxHeight:'90vh',overflow:'auto',animation:'slideUp 0.3s ease'}}
        onClick={e => e.stopPropagation()}>

        {/* Image */}
        <div style={{height:220,background:'linear-gradient(135deg,#FFF8F0,#F3EAE0)',position:'relative',display:'flex',alignItems:'center',justifyContent:'center'}}>
          {item.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.image_url} alt={item.name} style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'24px 24px 0 0'}} />
          ) : (
            <span style={{fontSize:80}}>{item.category?.slug === 'pizzas' ? '🍕' : item.category?.slug === 'burgers' ? '🍔' : item.category?.slug === 'poutines' ? '🍟' : '🍽️'}</span>
          )}
          <button onClick={onClose} style={{position:'absolute',top:16,right:16,width:36,height:36,background:'rgba(0,0,0,0.4)',border:'none',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',color:'white'}}>
            <X size={18}/>
          </button>
        </div>

        <div style={{padding:'24px 24px 32px'}}>
          {/* Title */}
          <div style={{marginBottom:20}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:12,marginBottom:6}}>
              <h2 style={{fontWeight:800,fontSize:22,color:'#1A0A00',margin:0}}>{item.name}</h2>
              <div style={{display:'flex',gap:6,flexShrink:0}}>
                {item.is_halal && <span style={{background:'#16A34A',color:'white',fontSize:10,fontWeight:700,padding:'3px 8px',borderRadius:100}}>Halal</span>}
                {item.tags?.includes('spicy') && <Flame size={16} color="#DC2626"/>}
              </div>
            </div>
            {item.name_fr && item.name_fr !== item.name && <p style={{color:'#9CA3AF',fontSize:13,fontStyle:'italic',margin:'0 0 8px'}}>{item.name_fr}</p>}
            {item.description && <p style={{color:'#6B7280',fontSize:14,lineHeight:1.6,margin:0}}>{item.description}</p>}
            <div style={{display:'flex',alignItems:'center',gap:6,marginTop:8}}>
              <Clock size={13} color="#9CA3AF"/>
              <span style={{fontSize:12,color:'#9CA3AF'}}>{item.preparation_time} min prep time</span>
            </div>
          </div>

          {/* Variants */}
          {item.variants && item.variants.length > 0 && (
            <div style={{marginBottom:24}}>
              <div style={{fontWeight:700,color:'#1A0A00',fontSize:14,marginBottom:12}}>
                Size <span style={{color:'#DC2626',fontSize:12}}>*Required</span>
              </div>
              <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                {item.variants.map(v => (
                  <button key={v.id} onClick={() => setSelectedVariant(v)}
                    style={{padding:'10px 18px',borderRadius:12,border:`2px solid ${selectedVariant?.id === v.id ? '#8B1A1A' : '#E5E7EB'}`,background:selectedVariant?.id === v.id ? '#8B1A1A' : 'white',color:selectedVariant?.id === v.id ? 'white' : '#374151',fontWeight:600,cursor:'pointer',transition:'all 0.15s',fontSize:13}}>
                    {v.name} — ${Number(v.price).toFixed(2)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Addons */}
          {item.addons && item.addons.length > 0 && (
            <div style={{marginBottom:24}}>
              <div style={{fontWeight:700,color:'#1A0A00',fontSize:14,marginBottom:12}}>Add-ons <span style={{color:'#9CA3AF',fontWeight:400,fontSize:12}}>(Optional)</span></div>
              <div style={{display:'flex',flexDirection:'column',gap:8}}>
                {item.addons.map(a => {
                  const selected = !!selectedAddons.find(x => x.id === a.id);
                  return (
                    <button key={a.id} onClick={() => toggleAddon(a)}
                      style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 16px',borderRadius:12,border:`2px solid ${selected?'#8B1A1A':'#E5E7EB'}`,background:selected?'rgba(139,26,26,0.05)':'white',cursor:'pointer',transition:'all 0.15s'}}>
                      <span style={{fontWeight:500,color:'#374151',fontSize:14}}>{a.name}</span>
                      <span style={{fontWeight:700,color:selected?'#8B1A1A':'#6B7280',fontSize:13}}>+${Number(a.price).toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special instructions */}
          <div style={{marginBottom:24}}>
            <div style={{fontWeight:700,color:'#1A0A00',fontSize:14,marginBottom:8}}>Special Instructions</div>
            <textarea value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Any special requests? Allergies? No onions?"
              style={{width:'100%',border:'2px solid #E5E7EB',borderRadius:12,padding:'12px 14px',fontSize:14,resize:'none',height:80,fontFamily:'inherit',outline:'none',transition:'border-color 0.15s'}}
              onFocus={e => (e.target as HTMLElement).style.borderColor='#8B1A1A'}
              onBlur={e => (e.target as HTMLElement).style.borderColor='#E5E7EB'}/>
          </div>

          {/* Quantity + Add */}
          <div style={{display:'flex',gap:16,alignItems:'center'}}>
            <div style={{display:'flex',alignItems:'center',gap:0,border:'2px solid #E5E7EB',borderRadius:12,overflow:'hidden'}}>
              <button onClick={() => setQty(q => Math.max(1, q-1))} style={{width:44,height:44,border:'none',background:'white',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,color:'#374151',transition:'background 0.15s'}}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background='#F9FAFB'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background='white'}>
                <Minus size={16}/>
              </button>
              <span style={{minWidth:40,textAlign:'center',fontWeight:700,fontSize:16,color:'#1A0A00'}}>{qty}</span>
              <button onClick={() => setQty(q => q+1)} style={{width:44,height:44,border:'none',background:'white',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#374151',transition:'background 0.15s'}}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background='#F9FAFB'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background='white'}>
                <Plus size={16}/>
              </button>
            </div>
            <button onClick={handleAdd} disabled={!item.is_available}
              style={{flex:1,background:item.is_available?'#8B1A1A':'#9CA3AF',color:'white',border:'none',borderRadius:14,padding:'14px 20px',fontWeight:700,fontSize:16,cursor:item.is_available?'pointer':'not-allowed',display:'flex',alignItems:'center',justifyContent:'center',gap:10,transition:'background 0.2s'}}
              onMouseEnter={e => { if(item.is_available) (e.currentTarget as HTMLElement).style.background='#A52020'; }}
              onMouseLeave={e => { if(item.is_available) (e.currentTarget as HTMLElement).style.background='#8B1A1A'; }}>
              <ShoppingCart size={18}/>
              Add to Cart — ${total.toFixed(2)}
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }`}</style>
    </div>
  );
}
