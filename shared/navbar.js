/* ===== ناوبر بالای صفحه + منوی موبایل ===== */
// چون این یک سایت چندصفحه‌ای (MPA) است، به‌جای setPage از تغییر مستقیم location استفاده می‌کنیم.

const NAV_PAGES = {
    home: '../home/index.html',
    about: '../about/index.html',
    portfolio: '../portfolio/index.html',
    templates: '../templates/index.html',
    services: '../services/index.html',
    blog: '../blog/index.html',
    contact: '../contact/index.html'
};

const goToPage = (id) => {
    const path = NAV_PAGES[id];
    if (path) window.location.href = path;
};

const Navbar = ({ lang, setLang, currentPage, t }) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { id: 'home', label: t.nav.home, icon: 'home' },
        { id: 'about', label: t.nav.about, icon: 'users' },
        { id: 'portfolio', label: t.nav.portfolio, icon: 'briefcase' },
        { id: 'templates', label: t.nav.templates, icon: 'layout-template' },
        { id: 'services', label: t.nav.services, icon: 'zap' },
        { id: 'blog', label: t.nav.blog, icon: 'book-open' },
        { id: 'contact', label: t.nav.contact, icon: 'phone' },
    ];

    return (
        <>
            <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ delay: 0.1, duration: 0.4 }} className="fixed top-0 left-0 right-0 z-40 px-4 py-4 pointer-events-none">
                <div className="pointer-events-auto max-w-6xl mx-auto glass rounded-full px-4 py-3 flex items-center justify-between shadow-2xl shadow-black/10">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => goToPage('home')}>
                        <div className="w-11 h-11 rounded-full overflow-hidden bg-black flex items-center justify-center">
                            <img src="../logo.jpg" alt="Web Mania logo" className="w-full h-full object-contain" />
                        </div>
                        <span className="font-bold text-lg hidden md:block tracking-tight">Web Mania</span>
                    </div>

                    <div className="hidden md:flex items-center gap-1 bg-primary/5 rounded-full p-1 border border-primary/5">
                        {navLinks.map((link) => (
                            <button key={link.id} onClick={() => goToPage(link.id)} className={link.id === 'contact' ? "ml-2 px-6 py-2 rounded-full text-sm font-bold bg-accent text-white hover:scale-105 transition-transform shadow-lg shadow-accent/20 flex items-center gap-2" : `relative px-5 py-2 rounded-full text-sm font-bold transition-all overflow-hidden ${currentPage === link.id ? 'text-background' : 'text-secondary hover:text-primary'}`}>
                                {currentPage === link.id && link.id !== 'contact' && <motion.div layoutId="activeTab" className="absolute inset-0 bg-primary rounded-full" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
                                <span className="relative z-10">{link.label}</span>
                                {link.id === 'contact' && <Icon name="arrow-left" size={16} />}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center">
                        <button onClick={() => setMenuOpen(true)} className="md:hidden w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-border"><Icon name="menu" size={20} /></button>
                    </div>
                </div>
            </motion.nav>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md" onClick={() => setMenuOpen(false)}>
                        <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }} className="absolute left-0 top-0 bottom-0 w-full sm:w-80 bg-[#09090b]/95 border-r border-white/10 p-6 flex flex-col relative overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
                            <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/20 rounded-full blur-[80px] pointer-events-none"></div>
                            <div className="flex justify-between items-center mb-12 relative z-10">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white"><Icon name="command" size={18} /></div>
                                    <span className="text-xl font-bold tracking-tight text-white">MENU</span>
                                </div>
                                <button onClick={() => setMenuOpen(false)} className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"><Icon name="x" size={20} /></button>
                            </div>
                            <div className="flex flex-col gap-2 relative z-10">
                                {navLinks.map((link, i) => (
                                    <motion.button key={link.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ delay: i * 0.05 + 0.1 }} onClick={() => { goToPage(link.id); setMenuOpen(false); }} className="group relative p-4 rounded-2xl hover:bg-white/5 transition-all duration-300 flex items-center gap-4 overflow-hidden w-full text-right">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${currentPage === link.id || link.id === 'contact' ? 'bg-accent text-white' : 'bg-white/5 text-zinc-500 group-hover:bg-white/10 group-hover:text-white'}`}><Icon name={link.icon} size={20} /></div>
                                        <div className={`text-lg font-bold tracking-tight transition-all duration-300 ${currentPage === link.id ? 'text-white' : 'text-zinc-400 group-hover:text-white'}`}>{link.label}</div>
                                        {currentPage === link.id && <div className="mr-auto w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>}
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};