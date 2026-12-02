import { useMemo, useState } from 'react';
import { Heart, Search, ShoppingBag, X, Plus, Minus, ArrowUpLeft, ArrowLeft, Check, ChevronLeft, Menu } from 'lucide-react';

type Product = {
  id: number;
  name: string;
  english: string;
  category: string;
  price: number;
  image: string;
  note: string;
  sizes?: string[];
  color: string;
  label?: string;
};

const products: Product[] = [
  { id: 1, name: 'معطف ظلّ', english: 'THE SHADE COAT', category: 'معاطف', price: 600, image: '/images/hero-shade-coat.jpg', note: 'حرير كريب ينسدل بخفة، بقصّة مستقيمة وتفاصيل يدوية على الأكمام.', sizes: ['XS', 'S', 'M', 'L'], color: 'أزرق ضبابي', label: 'اختيار المحررة' },
  { id: 2, name: 'حقيبة رِواق', english: 'RIWAQ MINI BAG', category: 'حقائب', price: 550, image: '/images/riwaq-bag.jpg', note: 'جلد إيطالي محبّب، صُنعت لترافقك من الصباح حتى آخر موعد.', color: 'كونياك' },
  { id: 3, name: 'قميص بين الورد', english: 'ROSE STUDY SHIRT', category: 'ملابس', price: 600, image: '/images/rose-shirt.jpg', note: 'قطن عضوي ناعم بقصّة تمنح المساحة للحركة.', sizes: ['36', '38', '40', '42'], color: 'عاجي' },
  { id: 4, name: 'حذاء خُطوة', english: 'KHUTWA SLINGBACK', category: 'أحذية', price: 450, image: '/images/khutwa-shoe.jpg', note: 'كعب منحوت من خشب الجوز، وملمس جلد سويدي يزداد جمالاً مع الوقت.', sizes: ['36', '37', '38', '39', '40'], color: 'طيني' },
  { id: 5, name: 'وشاح شمس', english: 'SUN HOUR SCARF', category: 'إكسسوارات', price: 200, image: '/images/sun-hour-scarf.jpg', note: 'حرير مطبوع في ميلانو، لوحة ألوان مستوحاة من شمس نجد.', color: 'ذهبي ورملي', label: 'كمية محدودة' },
  { id: 6, name: 'معطف مَدى', english: 'MADA OPEN COAT', category: 'معاطف', price: 600, image: '/images/mada-coat.jpg', note: 'توازن بين بنية واضحة وانسياب هادئ. قماش صوف خفيف منسوج في اليابان.', sizes: ['XS', 'S', 'M', 'L'], color: 'جملي دافئ' },
  { id: 7, name: 'سترة رَونق', english: 'THE ROUNAQ BLOUSON', category: 'معاطف', price: 650, image: '/images/rounaq-jacket.jpg', note: 'سترة خفيفة بنغمة طينية وقصّة مستوحاة من الخياطة الهادئة.', sizes: ['XS', 'S', 'M', 'L'], color: 'طيني' },
  { id: 8, name: 'فستان سَكينة', english: 'SAKINA DRESS', category: 'ملابس', price: 500, image: '/images/sakina-dress.jpg', note: 'فستان حرير بقصّة ملتفة، مصمم ليُلبس بطريقتك.', sizes: ['36', '38', '40', '42'], color: 'وردي غباري', label: 'جديد' },
  { id: 9, name: 'حذاء نَدى', english: 'NADA POINTED HEEL', category: 'أحذية', price: 450, image: '/images/nada-shoe.jpg', note: 'كعب بلون رملي وخطوط ناعمة تمنح الإطلالة توازناً هادئاً.', sizes: ['36', '37', '38', '39', '40'], color: 'رملي', label: 'جديد' },
  { id: 10, name: 'حقيبة نَسج', english: 'WOVEN FRAME BAG', category: 'حقائب', price: 500, image: '/images/woven-frame-bag.jpg', note: 'نسج يدوي ولمسة جلدية، بمساحة تكفي ما يرافقكِ طوال اليوم.', color: 'كراميل' },
  { id: 11, name: 'أقراط عُقدة', english: 'KNOT HOOPS', category: 'إكسسوارات', price: 150, image: '/images/knot-earrings.jpg', note: 'ذهب مصقول بتكوين عضوي يلتقط الضوء من كل زاوية.', color: 'ذهبي' },
  { id: 12, name: 'قلادة وَميض', english: 'AFTERGLOW NECKLACE', category: 'إكسسوارات', price: 300, image: '/images/afterglow-necklace.jpg', note: 'طبقتان رقيقتان من الذهب وقطعة مركزية تذكّر بلحظة خاصة.', color: 'ذهبي ناعم' },
];

const categories = ['الكل', 'معاطف', 'ملابس', 'حقائب', 'أحذية', 'إكسسوارات'];
const formatPrice = (value: number) => new Intl.NumberFormat('ar-SA').format(value);

function App() {
  const [category, setCategory] = useState('الكل');
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState<number[]>([]);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [cart, setCart] = useState<{ product: Product; quantity: number; size?: string }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [toast, setToast] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'الكل' || product.category === category;
    const matchesSearch = `${product.name} ${product.english} ${product.category}`.toLowerCase().includes(search.toLowerCase().trim());
    return matchesCategory && matchesSearch && (!wishlistOnly || wishlisted.includes(product.id));
  }), [category, search, wishlistOnly, wishlisted]);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const flash = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2300);
  };
  const toggleWishlist = (id: number) => {
    const active = wishlisted.includes(id);
    setWishlisted((current) => active ? current.filter((item) => item !== id) : [...current, id]);
    flash(active ? 'أُزيلت من محفوظاتك' : 'حُفظت لوقتٍ أجمل');
  };
  const addToCart = (product: Product, size?: string) => {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id && item.size === size);
      return existing
        ? current.map((item) => item === existing ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { product, quantity: 1, size }];
    });
    setSelected(null);
    setSelectedSize('');
    flash('أُضيفت إلى حقيبتك');
  };
  const changeQuantity = (index: number, amount: number) => setCart((current) => current.map((item, i) => i === index ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));

  return (
    <main className="atelier" dir="rtl">
      <div className="bg-[#4b312d] text-[#f2eee3] px-5 py-2 text-center topline tracking-[.13em]">
        شحن مجاني للطلبات فوق ١٬٥٠٠ ر.س <span className="mx-2 text-[#d4b77d]">—</span> صُنعت لتُعاش، لا لتُخزّن
      </div>
      <header className="masthead px-5 md:px-12">
        <div className="mx-auto max-w-[1440px] h-[88px] border-b border-[#cfc6b5] flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button aria-label="القائمة" onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2"><Menu size={20} strokeWidth={1.3}/></button>
            <nav className="hidden md:flex items-center gap-7 text-[13px]">
              <a href="#collection" className="underline-link">المجموعة</a><a href="#story" className="underline-link">حكاية LAMIÉ</a><a href="#journal" className="underline-link">دفتر atelier</a>
            </nav>
            <button aria-label="البحث" onClick={() => setSearchOpen(!searchOpen)} className="p-2 hover:text-[#87433b] transition-colors"><Search size={19} strokeWidth={1.4}/></button>
          </div>
          <a href="#" className="logo-mark text-[27px] md:text-[34px] leading-none">LAMI<span className="text-[#87433b]">É</span><span className="block font-sans text-[8px] tracking-[.34em] text-center mt-1.5">RIYADH · ATELIER</span></a>
          <div className="flex items-center gap-3 md:gap-6">
            <button onClick={() => { setWishlistOnly(!wishlistOnly); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }} aria-label="المحفوظات" className={`relative p-2 transition-colors ${wishlistOnly ? 'text-[#87433b]' : 'hover:text-[#87433b]'}`}>
              <Heart size={19} strokeWidth={1.4} fill={wishlistOnly ? 'currentColor' : 'none'}/>
              {wishlisted.length > 0 && <span className="absolute -top-0.5 -left-0.5 rounded-full bg-[#87433b] text-white text-[9px] w-4 h-4 flex items-center justify-center">{wishlisted.length}</span>}
            </button>
            <button onClick={() => setCartOpen(true)} aria-label="حقيبة التسوق" className="relative p-2 hover:text-[#87433b] transition-colors">
              <ShoppingBag size={20} strokeWidth={1.4}/>{itemCount > 0 && <span className="absolute -top-0.5 -left-1 rounded-full bg-[#87433b] text-white text-[9px] w-4 h-4 flex items-center justify-center">{itemCount}</span>}
            </button>
          </div>
        </div>
        {searchOpen && <div className="max-w-[1440px] mx-auto py-4 border-b border-[#cfc6b5] flex gap-3 items-center animate-[enter_.25s_both]"><Search size={17}/><input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ابحثي عن قطعة تحمل شيئاً منك..." className="flex-1 bg-transparent outline-none placeholder:text-[#998f82] text-sm"/><button onClick={() => { setSearch(''); setSearchOpen(false); }} aria-label="إغلاق البحث"><X size={18}/></button></div>}
        {mobileMenu && <nav className="md:hidden py-5 flex flex-col gap-4 border-b border-[#cfc6b5] text-sm"><a href="#collection" onClick={() => setMobileMenu(false)}>المجموعة</a><a href="#story" onClick={() => setMobileMenu(false)}>حكاية LAMIÉ</a><a href="#journal" onClick={() => setMobileMenu(false)}>دفتر atelier</a></nav>}
      </header>

      <section className="px-5 md:px-12 pt-7 md:pt-10 pb-14 md:pb-24 max-w-[1536px] mx-auto">
        <div className="flex justify-between items-center text-[10px] tracking-[.16em] text-[#796d61] mb-5"><span>مجموعة ربيع / صيف ٢٠٢٥</span><span className="hidden md:block">٢٤° ٤٢′ ٤٢″ شمالاً — الرياض</span></div>
        <div className="grid md:grid-cols-[.86fr_1.14fr] gap-7 md:gap-12 items-center">
          <div className="relative z-[1] py-4 md:py-12 md:pr-8">
            <p className="text-[#87433b] text-xs tracking-[.16em] mb-6">ما يشبهكِ، لا ما يشبه الجميع</p>
            <h1 className="hero-title font-medium">ارتدي<br/><span className="text-[#87433b] italic">حكايتكِ</span></h1>
            <p className="text-[#665b50] text-[15px] leading-[2.1] max-w-[390px] mt-7">قطعٌ تعيش معكِ، وتكبر بكِ. نصنع في الرياض أزياءً تعرف أن الأناقة الحقيقية لا تحتاج إلى أن ترفع صوتها.</p>
            <div className="mt-9 flex items-center gap-5">
              <a href="#collection" className="inline-flex items-center gap-4 bg-[#4b312d] text-[#f2eee3] px-6 py-4 text-sm hover:bg-[#723c35] transition-colors">اكتشفي المجموعة <ArrowUpLeft size={16}/></a>
              <span className="text-[10px] tracking-[.12em] text-[#81786c]">مصمّمة لتبقى</span>
            </div>
            <div className="absolute bottom-[-20px] left-[-3px] hidden md:block text-[11px] text-[#9c8e7b] [writing-mode:vertical-rl] tracking-[.2em]">01 / FOUND IN THE DETAILS</div>
          </div>
          <div className="hero-visual relative h-[440px] md:h-[670px] overflow-hidden image-wash">
            <img src="/images/hero-shade-coat.jpg" alt="إطلالة من مجموعة LAMIÉ" className="absolute inset-0 w-full h-full object-cover object-[center_35%]"/>
            <div className="absolute bottom-6 right-6 left-6 z-[1] flex justify-between items-end text-[#f2eee3]">
              <div><div className="text-[10px] tracking-[.2em] mb-2">THE QUIET FORM</div><div className="text-[14px]">حين تصبح البساطة توقيعاً</div></div>
              <span className="border border-white/50 rounded-full w-11 h-11 flex items-center justify-center"><ArrowUpLeft size={18}/></span>
            </div>
            <span className="absolute top-6 left-6 z-[1] text-white text-[9px] tracking-[.22em] [writing-mode:vertical-rl]">LAMIÉ — RIYADH</span>
          </div>
        </div>
      </section>

      <div className="border-y border-[#cfc6b5] overflow-hidden py-4">
        <div className="mx-auto max-w-[1440px] px-5 flex justify-between gap-4 text-[10px] tracking-[.16em] text-[#756b60]">
          <span>صناعة محلية، بحسّ عالمي</span><span className="text-[#b2915e]">·</span><span>تفاصيل تُروى بالملمس</span><span className="hidden sm:inline text-[#b2915e]">·</span><span className="hidden sm:inline">مساحةٌ لأسلوبكِ الخاص</span><span className="hidden md:inline text-[#b2915e]">·</span><span className="hidden md:inline">من الرياض، بكل محبة</span>
        </div>
      </div>

      <section id="collection" className="px-5 md:px-12 py-16 md:py-24 max-w-[1536px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-9">
          <div><p className="text-[#87433b] text-[10px] tracking-[.18em] mb-3">THE EDIT / ٠١</p><h2 className="text-[38px] md:text-[56px] leading-none">أشياء نعود إليها</h2></div>
          <p className="max-w-[320px] text-[#74695e] leading-7 text-sm">ليست مجموعة موسمية. إنها قطع مختارة بعناية لتكون جزءاً من قصّتكِ، عاماً بعد عام.</p>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#cfc6b5] pb-4 mb-7">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((item) => <button key={item} onClick={() => { setCategory(item); setWishlistOnly(false); }} className={`shrink-0 px-4 py-2 text-[12px] transition-all ${category === item && !wishlistOnly ? 'bg-[#4b312d] text-[#f2eee3]' : 'text-[#74695e] hover:text-[#87433b]'}`}>{item}</button>)}
            {wishlistOnly && <button onClick={() => setWishlistOnly(false)} className="shrink-0 px-4 py-2 text-[12px] bg-[#87433b] text-[#f2eee3] flex gap-2 items-center">محفوظاتي <X size={13}/></button>}
          </div>
          <span className="text-[10px] tracking-[.12em] text-[#857b6f] shrink-0">{filtered.length.toLocaleString('ar-SA')} قطع مختارة</span>
        </div>
        {filtered.length ? <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 md:gap-x-5 gap-y-9 md:gap-y-12">
          {filtered.map((product, index) => <article key={product.id} className="product-card group" style={{ animationDelay: `${Math.min(index, 5) * .055}s` }}>
            <div className="product-image relative aspect-[.77] overflow-hidden cursor-pointer" onClick={() => { setSelected(product); setSelectedSize(''); }}>
              <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover"/>
              {product.label && <span className="absolute top-3 right-3 bg-[#f2eee3]/90 px-2.5 py-1 text-[9px] tracking-[.08em]">{product.label}</span>}
              <button onClick={(event) => { event.stopPropagation(); toggleWishlist(product.id); }} aria-label={wishlisted.includes(product.id) ? 'إزالة من المحفوظات' : 'أضيفي للمحفوظات'} className={`absolute top-3 left-3 w-9 h-9 bg-[#f2eee3]/90 flex items-center justify-center transition-all hover:bg-[#f2eee3] ${wishlisted.includes(product.id) ? 'text-[#87433b]' : 'text-[#544840]'}`}><Heart size={17} strokeWidth={1.4} fill={wishlisted.includes(product.id) ? 'currentColor' : 'none'}/></button>
              <button onClick={(event) => { event.stopPropagation(); setSelected(product); setSelectedSize(''); }} className="absolute bottom-0 inset-x-0 bg-[#4b312d] text-[#f2eee3] py-3 text-[12px] translate-y-full group-hover:translate-y-0 transition-transform hidden md:flex items-center justify-center gap-2">اختاري القطعة <ArrowUpLeft size={14}/></button>
            </div>
            <div className="pt-3 flex justify-between gap-2 items-start cursor-pointer" onClick={() => { setSelected(product); setSelectedSize(''); }}>
              <div><p className="text-[14px] md:text-[16px]">{product.name}</p><p className="text-[8px] md:text-[9px] tracking-[.15em] text-[#978a7b] mt-1" dir="ltr">{product.english}</p></div>
              <span className="text-[12px] md:text-[13px] whitespace-nowrap pt-1">{formatPrice(product.price)} <span className="text-[9px] text-[#81786c]">ر.س</span></span>
            </div>
            <div className="md:hidden mt-3"><button onClick={() => { setSelected(product); setSelectedSize(''); }} className="w-full border border-[#cfc6b5] py-2.5 text-[11px]">اختاري القطعة <ArrowUpLeft className="inline mr-1" size={13}/></button></div>
          </article>)}
        </div> : <div className="py-24 text-center border border-dashed border-[#cfc6b5]"><p className="text-xl">لا شيء هنا بعد</p><p className="text-sm text-[#81786c] mt-2">جرّبي تصنيفاً آخر أو ابدئي بحكاية جديدة.</p><button onClick={() => { setWishlistOnly(false); setCategory('الكل'); setSearch(''); }} className="underline-link mt-5 text-sm">عرض كل القطع</button></div>}
      </section>

      <section id="story" className="bg-[#4b312d] text-[#f2eee3] py-16 md:py-24 px-5 md:px-12">
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-9 md:gap-20 items-center">
          <div className="relative h-[340px] md:h-[510px] overflow-hidden order-2 md:order-1">
            <img src="/images/movement-story.jpg" alt="تفاصيل جلسة تصوير LAMIÉ" loading="lazy" className="w-full h-full object-cover object-center"/>
            <span className="absolute bottom-4 right-4 text-[9px] tracking-[.18em] text-white">A STUDY IN MOVEMENT / 2025</span>
          </div>
          <div className="order-1 md:order-2 md:pr-10">
            <p className="text-[#d8bb88] text-[10px] tracking-[.2em] mb-5">OUR POINT OF VIEW</p>
            <h2 className="text-[42px] md:text-[64px] leading-[1.2]">نؤمن أن<br/>الأسلوب <span className="text-[#d8bb88] italic">صوتٌ داخلي.</span></h2>
            <p className="text-[#e1d6c8]/75 leading-[2.1] text-sm md:text-base max-w-[440px] mt-6">بدأت LAMIÉ من سؤال بسيط: ماذا لو كانت القطعة التي ترتدينها تقول شيئاً عنكِ، لا عن الموسم؟ نصمّم بإيقاع أبطأ، ونختار خاماتنا كما نختار كلماتنا — بقصد.</p>
            <a href="#journal" className="mt-8 inline-flex gap-4 items-center text-sm text-[#d8bb88] underline-link">اقرئي حكايتنا <ArrowLeft size={15}/></a>
          </div>
        </div>
      </section>

      <section id="journal" className="px-5 md:px-12 py-16 md:py-24 max-w-[1536px] mx-auto">
        <div className="flex items-end justify-between mb-9"><div><p className="text-[#87433b] text-[10px] tracking-[.18em] mb-3">NOTES FROM THE ATELIER</p><h2 className="text-[34px] md:text-[48px]">دفتر الأشياء الجميلة</h2></div><span className="hidden md:block text-[10px] tracking-[.15em] text-[#857b6f]">ملاحظات من مشغلنا — ٠٣</span></div>
        <div className="grid md:grid-cols-[1.25fr_.75fr] gap-4">
          <article className="relative h-[330px] md:h-[430px] overflow-hidden group bg-[#d8cdb9]">
            <img src="/images/materials-journal.jpg" alt="ألوان وملمس مجموعة LAMIÉ" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#231b18]/65 via-transparent to-transparent"/>
            <div className="absolute bottom-6 right-6 left-6 text-[#f2eee3]"><p className="text-[9px] tracking-[.18em] mb-2">MATERIAL / ٠١</p><h3 className="text-2xl md:text-3xl">للملمس ذاكرة</h3><p className="text-xs mt-2 text-white/75">عن أقمشة تترك أثراً على الجلد، لا على الرف.</p></div>
          </article>
          <div className="grid grid-rows-2 gap-4">
            <article className="bg-[#ded6c8] p-6 md:p-8 flex flex-col justify-between min-h-[180px]">
              <div className="flex justify-between text-[9px] tracking-[.17em] text-[#8a7869]"><span>OBJECT / ٠٢</span><span>الرياض</span></div><div><h3 className="text-[24px] md:text-[30px]">مساحة للهواء</h3><p className="text-xs mt-2 text-[#786d61]">لماذا نترك للقطعة مجالاً كي تتنفس؟</p></div><span className="self-end"><ArrowUpLeft size={17}/></span>
            </article>
            <article className="bg-[#c8c0ae] p-6 md:p-8 flex flex-col justify-between min-h-[180px]">
              <div className="flex justify-between text-[9px] tracking-[.17em] text-[#766a5c]"><span>MADE SLOWLY / ٠٣</span><span>٣ دقائق قراءة</span></div><div><h3 className="text-[24px] md:text-[30px]">قيمة ما يبقى</h3><p className="text-xs mt-2 text-[#6e6257]">عن الإصلاح، والعناية، والاختيار بوعي.</p></div><span className="self-end"><ArrowUpLeft size={17}/></span>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 md:px-12 pb-16 md:pb-24 max-w-[1536px] mx-auto">
        <div className="border-y border-[#cfc6b5] py-10 md:py-14 flex flex-col md:flex-row justify-between gap-8 items-start md:items-end">
          <div><p className="text-[#87433b] text-[10px] tracking-[.18em] mb-3">A LETTER, OCCASIONALLY</p><h2 className="text-[30px] md:text-[42px]">رسالة قصيرة، من مشغلنا إلى بريدكِ.</h2></div>
          <form className="flex w-full md:w-[420px] border-b border-[#766a5c] pb-2" onSubmit={(event) => { event.preventDefault(); flash('وصلت رسالتكِ، سنكتب لكِ قريباً'); }}>
            <input type="email" required placeholder="بريدكِ الإلكتروني" className="bg-transparent outline-none flex-1 text-sm placeholder:text-[#95897a]"/>
            <button className="text-[#87433b] text-sm flex items-center gap-2">انضمّي <ArrowLeft size={15}/></button>
          </form>
        </div>
      </section>

      <footer className="bg-[#e6e0d4] px-5 md:px-12 py-8">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-5 text-[10px] text-[#796d61] tracking-[.1em]">
          <span className="logo-mark text-[22px] text-[#4b312d]">LAMIÉ</span><span>صُنع في الرياض، ليذهب إلى العالم.</span><div className="flex gap-5"><a href="#collection" className="hover:text-[#87433b]">إنستغرام</a><a href="#story" className="hover:text-[#87433b]">تواصلي معنا</a><span>© ٢٠٢٥</span></div>
        </div>
      </footer>

      {selected && <div className="modal-backdrop fixed inset-0 z-40 bg-[#231b18]/55 p-4 md:p-8 flex items-center justify-center" onClick={() => setSelected(null)}>
        <div className="modal-panel bg-[#f2eee3] w-full max-w-[860px] max-h-[90dvh] overflow-auto relative grid md:grid-cols-2" onClick={(event) => event.stopPropagation()}>
          <button onClick={() => setSelected(null)} aria-label="إغلاق" className="absolute top-3 left-3 z-10 bg-[#f2eee3]/90 w-9 h-9 flex items-center justify-center"><X size={19}/></button>
          <div className="h-[330px] md:h-[570px] bg-[#e5dfd2]"><img src={selected.image} alt={selected.name} className="w-full h-full object-cover"/></div>
          <div className="p-6 md:p-10 flex flex-col">
            <p className="text-[9px] tracking-[.18em] text-[#877a6b]" dir="ltr">{selected.english}</p><h2 className="text-[32px] mt-2">{selected.name}</h2>
            <p className="mt-3 text-[17px]">{formatPrice(selected.price)} <span className="text-sm">ر.س</span></p>
            <p className="mt-6 text-sm text-[#70655a] leading-[2]">{selected.note}</p>
            <div className="mt-6 text-xs flex justify-between"><span>اللون</span><span className="text-[#71665b]">{selected.color}</span></div>
            {selected.sizes && <div className="mt-7"><div className="flex justify-between text-xs mb-3"><span>اختاري المقاس</span><button className="underline text-[#8b7d6d]" onClick={() => flash('دليل المقاسات متاح عبر خدمة العملاء')}>دليل المقاسات</button></div><div className="flex gap-2">{selected.sizes.map((size) => <button key={size} onClick={() => setSelectedSize(size)} className={`w-11 h-11 border text-xs transition-colors ${selectedSize === size ? 'bg-[#4b312d] text-[#f2eee3] border-[#4b312d]' : 'border-[#cfc6b5] hover:border-[#4b312d]'}`}>{size}</button>)}</div></div>}
            <button onClick={() => selected.sizes && !selectedSize ? flash('اختاري المقاس أولاً') : addToCart(selected, selectedSize || undefined)} className="mt-auto pt-8">
              <span className="w-full bg-[#4b312d] text-[#f2eee3] py-4 flex justify-center items-center gap-3 text-sm hover:bg-[#723c35] transition-colors">أضيفي إلى الحقيبة <ShoppingBag size={16}/></span>
            </button>
            <p className="text-[10px] text-[#887d70] mt-4 text-center">تغليف خاص مجاني لكل طلب</p>
          </div>
        </div>
      </div>}

      {cartOpen && <div className="drawer-backdrop fixed inset-0 z-40 bg-[#231b18]/45 flex justify-start" onClick={() => setCartOpen(false)}>
        <aside className="drawer-panel bg-[#f2eee3] w-full max-w-[490px] h-full flex flex-col shadow-2xl" onClick={(event) => event.stopPropagation()}>
          <div className="px-6 py-5 border-b border-[#cfc6b5] flex justify-between items-center"><div><p className="text-[9px] tracking-[.18em] text-[#897b6b]">YOUR EDIT</p><h2 className="text-2xl mt-1">حقيبتكِ <span className="text-sm text-[#81786c]">({itemCount})</span></h2></div><button onClick={() => setCartOpen(false)} aria-label="إغلاق الحقيبة" className="p-2"><X size={20}/></button></div>
          {cart.length ? <>
            <div className="flex-1 overflow-auto px-6">
              {cart.map((item, index) => <div key={`${item.product.id}-${item.size}`} className="py-5 border-b border-[#d8d0c2] flex gap-4">
                <img src={item.product.image} alt={item.product.name} className="w-[92px] h-[118px] object-cover bg-[#e5dfd2]"/>
                <div className="flex-1 flex flex-col"><div className="flex justify-between gap-2"><div><h3 className="text-[15px]">{item.product.name}</h3><p className="text-[9px] tracking-[.14em] text-[#988b7c] mt-1" dir="ltr">{item.product.english}</p></div><button onClick={() => changeQuantity(index, -item.quantity)} aria-label="حذف القطعة" className="text-[#86796a] hover:text-[#87433b]"><X size={16}/></button></div>
                  <p className="text-xs text-[#7d7164] mt-2">{item.size ? `المقاس ${item.size} · ` : ''}{item.product.color}</p><div className="mt-auto flex justify-between items-center"><div className="flex items-center border border-[#cfc6b5]"><button onClick={() => changeQuantity(index, -1)} aria-label="تقليل الكمية" className="p-2"><Minus size={12}/></button><span className="text-xs w-5 text-center">{item.quantity}</span><button onClick={() => changeQuantity(index, 1)} aria-label="زيادة الكمية" className="p-2"><Plus size={12}/></button></div><span className="text-sm">{formatPrice(item.product.price * item.quantity)} ر.س</span></div>
                </div>
              </div>)}
            </div>
            <div className="border-t border-[#cfc6b5] p-6">
              <div className="flex justify-between text-sm mb-2"><span>المجموع الفرعي</span><span>{formatPrice(total)} ر.س</span></div><p className="text-[10px] text-[#81786c] mb-4">تُحتسب تكلفة التوصيل عند إتمام الطلب.</p>
              <button onClick={() => setCheckoutNotice(true)} className="w-full bg-[#4b312d] text-[#f2eee3] py-4 text-sm hover:bg-[#723c35] transition-colors">متابعة إلى الدفع <ArrowLeft className="inline mr-2" size={15}/></button>
              {checkoutNotice && <div className="mt-3 bg-[#e6e0d4] p-3 text-xs leading-6 text-[#62584e] flex gap-2"><Check size={15} className="shrink-0 mt-1 text-[#87433b]"/> هذه تجربة عرض فقط؛ الدفع غير مفعّل حالياً. ستبقى اختياراتك محفوظة في هذه الجلسة.</div>}
            </div>
          </> : <div className="flex-1 flex flex-col items-center justify-center text-center px-10"><ShoppingBag size={31} strokeWidth={1} className="text-[#9e8e7b] mb-5"/><h3 className="text-xl">بداية حكاية جديدة</h3><p className="text-sm text-[#7c7064] mt-2 leading-7">حقيبتكِ فارغة الآن. اختاري قطعةً تشبهكِ ودعي الباقي علينا.</p><button onClick={() => { setCartOpen(false); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }} className="mt-6 border-b border-[#4b312d] pb-1 text-sm">اكتشفي القطع <ChevronLeft className="inline" size={15}/></button></div>}
        </aside>
      </div>}
      {toast && <div className="toast-pop fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#4b312d] text-[#f2eee3] px-5 py-3 flex items-center gap-3 text-sm shadow-lg"><Check size={15} className="text-[#d8bb88]"/>{toast}</div>}
    </main>
  );
}

export default App;
