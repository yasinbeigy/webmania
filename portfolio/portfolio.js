/* ===== صفحه نمونه‌کارها ===== */
const PortfolioPage = ({ t }) => {
    const projects = [
        {
            id: 1,
            title: 'ریمچ کافی',
            category: 'cafe',
            desc: 'منوی دیجیتال و سایت کافه با طراحی مدرن و سرعت بالا',
            image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
            link: 'https://rematchcoffee.ir',
            tags: ['منوی دیجیتال', 'PWA', 'طراحی اختصاصی']
        },
        {
            id: 2,
            title: 'ارمغان سبز اروند',
            category: 'corporate',
            desc: 'سایت شرکتی تولیدکننده کود و سم با پنل مدیریت پیشرفته',
            image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
            link: 'https://armaghansabzarvand.com',
            tags: ['سایت شرکتی', 'پنل مدیریت', 'چندزبانه']
        }
    ];

    return (
        <div className="max-w-6xl mx-auto pt-32 pb-20 px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-6xl font-black mb-4 text-primary">{t.portfolio.title}</h1>
                <p className="text-secondary">{t.portfolio.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, i) => (
                    <motion.div key={project.id} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="portfolio-card group relative rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl">
                        <div className="relative h-[400px] overflow-hidden">
                            <img src={project.image} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                            <div className="absolute top-4 right-4 flex gap-2">
                                {project.tags.map(tag => <span key={tag} className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-bold text-accent">{tag}</span>)}
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-8">
                                <span className="text-accent text-xs font-bold uppercase tracking-wider mb-2 block">{project.category === 'cafe' ? 'کافه و رستوران' : 'شرکتی'}</span>
                                <h3 className="text-3xl font-black text-white mb-2">{project.title}</h3>
                                <p className="text-zinc-300 mb-4">{project.desc}</p>
                                <div className="flex gap-3">
                                    <a href={project.link} target="_blank" className="px-6 py-3 bg-accent text-white rounded-xl font-bold text-sm hover:scale-105 transition-transform flex items-center gap-2"><Icon name="external-link" size={16} />مشاهده سایت</a>
                                    <button onClick={() => goToPage('contact')} className="px-6 py-3 bg-white/10 backdrop-blur-md text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-colors">سفارش مشابه</button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
            <div className="mt-16 text-center p-12 rounded-3xl bg-surface/30 border border-white/5">
                <h3 className="text-2xl font-bold text-primary mb-4">پروژه بعدی متعلق به توئه</h3>
                <p className="text-secondary mb-6">بیا با هم یه چیزی بسازیم که افتخار کنیم بهش</p>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => goToPage('contact')} className="px-8 py-4 bg-accent text-white rounded-2xl font-bold">شروع پروژه</motion.button>
            </div>
        </div>
    );
};

renderPage('portfolio', PortfolioPage);
