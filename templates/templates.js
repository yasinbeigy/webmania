/* ===== صفحه قالب‌ها + پنجره پیش‌نمایش قالب ===== */

// مودال پیش‌نمایش قالب (iframe با تغییر سایز)
const TemplatePreview = ({ template, onClose, t }) => {
    const [device, setDevice] = useState('desktop');
    const [showContact, setShowContact] = useState(false);

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.body.style.overflow = 'hidden';
            return () => { document.body.style.overflow = ''; };
        }
    }, []);

    return (
        <div className="fixed inset-0 z-[9999] bg-[#0a0a0a] flex flex-col">
            <div className="h-16 md:h-20 border-b border-white/10 bg-surface flex items-center justify-between px-4 md:px-8 shrink-0">
                <div className="flex items-center gap-4">
                    <button onClick={onClose} className="flex items-center gap-2 text-secondary hover:text-primary transition-colors font-bold p-2 hover:bg-white/5 rounded-lg"><Icon name="x" size={20} /> <span className="hidden md:inline">{t.preview.close}</span></button>
                    <div className="w-px h-6 bg-white/10 hidden md:block"></div>
                    <span className="font-bold text-primary text-sm md:text-base truncate max-w-[150px] md:max-w-xs">{template.title}</span>
                </div>
                <div className="flex items-center gap-2 bg-black/50 border border-white/10 rounded-xl p-1">
                    <button onClick={() => setDevice('desktop')} className={`p-2.5 rounded-lg transition-all ${device === 'desktop' ? 'bg-accent text-white shadow-lg' : 'text-secondary hover:text-primary hover:bg-white/5'}`} title={t.preview.desktop}><Icon name="monitor" size={18} /></button>
                    <button onClick={() => setDevice('tablet')} className={`p-2.5 rounded-lg transition-all ${device === 'tablet' ? 'bg-accent text-white shadow-lg' : 'text-secondary hover:text-primary hover:bg-white/5'}`} title={t.preview.tablet}><Icon name="tablet" size={18} /></button>
                    <button onClick={() => setDevice('mobile')} className={`p-2.5 rounded-lg transition-all ${device === 'mobile' ? 'bg-accent text-white shadow-lg' : 'text-secondary hover:text-primary hover:bg-white/5'}`} title={t.preview.mobile}><Icon name="smartphone" size={18} /></button>
                </div>
                <button onClick={() => setShowContact(true)} className="px-4 md:px-6 py-2.5 bg-accent text-white rounded-xl font-bold text-sm hover:scale-105 transition-transform shadow-lg shadow-accent/20 flex items-center gap-2"><Icon name="message-circle" size={16} /> <span className="hidden md:inline">{t.templates.buy}</span></button>
            </div>
            <div className="flex-1 overflow-hidden flex items-center justify-center p-4 md:p-8 bg-fixed">
                <div className={`template-frame relative ${device === 'mobile' ? 'w-[375px] h-[812px]' : device === 'tablet' ? 'w-[768px] h-[1024px]' : 'w-full h-full max-w-[1400px]'}`}>
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 text-xs text-zinc-500 font-mono">
                        {device === 'mobile' && <><Icon name="smartphone" size={12} /> 375×812</>}
                        {device === 'tablet' && <><Icon name="tablet" size={12} /> 768×1024</>}
                        {device === 'desktop' && <><Icon name="monitor" size={12} /> 100%</>}
                    </div>
                    <div className="w-full h-full bg-white rounded-lg md:rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                        <iframe src={template.link} className="w-full h-full bg-white" title={template.title} sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
                    </div>
                    {device !== 'desktop' && <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-zinc-700 rounded-full"></div>}
                </div>
            </div>
            {showContact && (
                <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowContact(false)}>
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-surface border border-white/10 rounded-3xl p-8 max-w-md w-full text-center" onClick={e => e.stopPropagation()}>
                        <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center text-accent mx-auto mb-4"><Icon name="message-circle" size={32} /></div>
                        <h3 className="text-2xl font-bold text-primary mb-2">{t.preview.contactForOrder}</h3>
                        <p className="text-secondary mb-6">برای سفارش این قالب یا مشاوره رایگان، با ما در تماس باشید</p>
                        <div className="flex gap-3 justify-center">
                            <a href="https://t.me/+989934686048" target="_blank" className="px-6 py-3 bg-accent text-white rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2"><Icon name="send" size={18} />تلگرام</a>
                            <a href="https://instagram.com/webmania.studio" target="_blank" className="px-6 py-3 bg-white/10 text-white rounded-xl font-bold hover:bg-white/20 transition-colors flex items-center gap-2"><Icon name="instagram" size={18} />اینستاگرام</a>
                        </div>
                        <button onClick={() => setShowContact(false)} className="mt-4 text-secondary hover:text-primary text-sm">بستن</button>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

// لیست/جزئیات قالب‌ها
const TemplatesPage = ({ t }) => {
    const [filter, setFilter] = useState('all');
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [previewTemplate, setPreviewTemplate] = useState(null);

    const templates = [
        { id: 1, category: 'shop', title: "قالب فروشگاهی", price: null, desc: "قالب فروشگاهی حرفه‌ای مشابه دیجی‌کالا با پنل مدیریت اختصاصی.", image: "https://images.unsplash.com/photo-1472851294608-415522f96318?w=800&q=80", link: "https://webmaniastudio.github.io/shop/", features: ["Next.js 14", "درگاه پرداخت", "پنل مدیریت"] },
        { id: 2, category: 'startup', title: "قالب رستوران", price: null, desc: "مناسب برای رستوران‌ها و کافه‌ها با قابلیت منوی دیجیتال و رزرو.", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", link: "https://webmaniastudio.github.io/restaurant/", features: ["رزرو آنلاین", "منوی دیجیتال", "گالری تصاویر"] },
        { id: 3, category: 'personal', title: "پورتفولیو شخصی", price: null, desc: "ویژه فریلنسرها، طراحان و برنامه نویسان برای نمایش رزومه.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80", link: "https://webmaniastudio.github.io/folio/", features: ["تم دارک/لایت", "وبلاگ", "فرم تماس"] },
        { id: 4, category: 'startup', title: "آموزش آنلاین", price: null, desc: "پلتفرم آموزشی کامل با قابلیت برگزاری دوره‌های آنلاین و آزمون.", image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80", link: "https://webmaniastudio.github.io/training/", features: ["پنل دانشجو", "آزمون آنلاین", "پخش ویدیو"] },
        { id: 5, category: 'startup', title: "گردشگری و سفر", price: null, desc: "مناسب آژانس‌های مسافرتی و تورهای گردشگری برای معرفی مقاصد.", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80", link: "https://webmaniastudio.github.io/tourism/", features: ["رزرو تور", "معرفی مقاصد", "جستجوی پیشرفته"] },
        { id: 6, category: 'startup', title: "لندینگ محصول", price: null, desc: "لندینگ پیج اختصاصی برای معرفی محصول، اپلیکیشن یا خدمات.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", link: "https://webmaniastudio.github.io/landing/landing.html", features: ["انیمیشن جذاب", "سرعت بالا", "سئو عالی"] },
        { id: 7, category: 'startup', title: "قالب شرکتی", price: null, desc: "وب‌سایت رسمی و شیک برای شرکت‌ها، سازمان‌ها و استارتاپ‌ها.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", link: "https://webmaniastudio.github.io/company/", features: ["معرفی تیم", "خدمات ما", "چند زبانه"] },
        { id: 8, category: 'personal', title: "مجله خبری", price: null, desc: "قالب وبلاگ و مجله اینترنتی مدرن برای انتشار محتوا.", image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80", link: "https://webmaniastudio.github.io/magazine/magazine.html", features: ["دسته‌بندی", "نویسندگان", "اشتراک خبرنامه"] },
    ];

    const filteredTemplates = filter === 'all' ? templates : templates.filter(tp => tp.category === filter);

    // اگر کاربر در حال پیش‌نمایش است، فقط مودال را نمایش بده
    if (previewTemplate) {
        return <TemplatePreview template={previewTemplate} onClose={() => setPreviewTemplate(null)} t={t} />;
    }

    // صفحه جزئیات یک قالب
    if (selectedTemplate) {
        return (
            <div className="max-w-6xl mx-auto pt-32 pb-20 px-4 min-h-screen">
                <button onClick={() => setSelectedTemplate(null)} className="mb-8 flex items-center gap-2 text-secondary hover:text-primary transition-colors"><Icon name="arrow-right" size={20} /> {t.templates.back}</button>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-[400px] lg:h-[600px] group">
                        <img src={selectedTemplate.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <button onClick={() => setPreviewTemplate(selectedTemplate)} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 border border-white/30"><Icon name="eye" size={32} /></button>
                    </div>
                    <div className="space-y-8">
                        <div>
                            <div className="flex items-center gap-3 mb-4"><span className="px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 text-xs font-bold">{selectedTemplate.category.toUpperCase()}</span></div>
                            <h1 className="text-4xl md:text-5xl font-black text-primary mb-4">{selectedTemplate.title}</h1>
                            <p className="text-lg text-secondary leading-relaxed">{selectedTemplate.desc}</p>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-primary">امکانات</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {selectedTemplate.features.map(f => <div key={f} className="flex items-center gap-2 text-secondary"><Icon name="check-circle" size={16} className="text-green-500" /><span className="text-sm">{f}</span></div>)}
                            </div>
                        </div>
                        <div className="p-6 rounded-2xl bg-surface/50 border border-white/10 backdrop-blur-sm">
                            <div className="flex justify-between items-end mb-6">
                                <div>
                                    <div className="text-3xl font-black text-primary">{t.templates.contactForPrice}</div>
                                    <p className="text-sm text-secondary mt-2">قیمت بسته به نیاز شما متفاوت است</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={() => setPreviewTemplate(selectedTemplate)} className="flex-1 py-4 rounded-xl bg-accent text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-accent/20 flex items-center justify-center gap-2"><Icon name="eye" size={20} />{t.templates.preview}</button>
                            </div>
                            <p className="text-xs text-secondary text-center mt-4">برای سفارش از طریق فرم تماس یا سوشال مدیا اقدام کنید</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    // لیست قالب‌ها
    return (
        <div className="max-w-6xl mx-auto pt-32 pb-20 px-4 min-h-screen">
            <div className="relative mb-16 text-center">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block mb-4 px-4 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-bold tracking-wider">{t.templates.ready}</motion.div>
                <h1 className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-primary/50 tracking-tight">{t.templates.title}</h1>
                <p className="text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">{t.templates.subtitle}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
                {[{ id: 'all', label: t.templates.filters.all, icon: 'grid' }, { id: 'shop', label: t.templates.filters.shop, icon: 'shopping-bag' }, { id: 'startup', label: t.templates.filters.startup, icon: 'rocket' }, { id: 'personal', label: t.templates.filters.personal, icon: 'user' }].map(cat => (
                    <button key={cat.id} onClick={() => setFilter(cat.id)} className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all flex items-center gap-2 relative overflow-hidden group ${filter === cat.id ? 'bg-accent text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]' : 'bg-surface border border-border text-secondary hover:border-accent/50 hover:text-primary'}`}>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        <Icon name={cat.icon} size={18} />{cat.label}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode='popLayout'>
                    {filteredTemplates.map((item, i) => (
                        <motion.div key={item.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.1 }} onClick={() => setSelectedTemplate(item)} className="cursor-pointer">
                            <div className="template-card-hover group h-full bg-surface/50 backdrop-blur-sm border border-white/5 rounded-3xl overflow-hidden flex flex-col relative">
                                <div className="relative h-64 overflow-hidden">
                                    <img loading="lazy" src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent opacity-90" />
                                    <div className="absolute top-4 right-4"><span className="px-3 py-1 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 text-xs font-bold text-white flex items-center gap-1 shadow-lg">{item.category === 'shop' ? 'Store' : item.category === 'startup' ? 'Business' : 'Personal'}</span></div>
                                </div>
                                <div className="p-6 pt-4 flex flex-col flex-1 relative">
                                    <h3 className="text-2xl font-black text-primary mb-2 group-hover:text-accent transition-colors">{item.title}</h3>
                                    <p className="text-sm text-secondary leading-relaxed line-clamp-2 mb-4">{item.desc}</p>
                                    <div className="mt-auto flex items-end justify-between border-t border-white/5 pt-4">
                                        <div><span className="text-sm font-bold text-accent">{t.templates.contactForPrice}</span></div>
                                        <div className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors"><Icon name="arrow-left" size={20} /></div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

renderPage('templates', TemplatesPage);
