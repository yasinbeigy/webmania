/* ===== اپ اصلی پنل ادمین (لاگین + Layout + Routing داخلی) ===== */

const AdminApp = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [loading, setLoading] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const [blogs, setBlogs] = useState([]);
    const [portfolios, setPortfolios] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [messages, setMessages] = useState([]);
    const [collaborations, setCollaborations] = useState([]);

    useEffect(() => {
        const session = sessionStorage.getItem('admin_auth');
        if (session) setIsLoggedIn(true);
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}?action=login`, {
                method: 'POST',
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            if (data.success) {
                setIsLoggedIn(true);
                sessionStorage.setItem('admin_auth', 'true');
            } else {
                alert('نام کاربری یا رمز عبور اشتباه است');
            }
        } catch (err) {
            // حالت دمو در صورت نبود سرور
            if (username === 'admin' && password === 'admin') {
                setIsLoggedIn(true);
                sessionStorage.setItem('admin_auth', 'true');
                alert('حالت دمو: بدون اتصال به دیتابیس وارد شدید');
            } else {
                alert('خطا در اتصال به سرور');
            }
        }
        setLoading(false);
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const [b, p, t, m, c] = await Promise.all([
                fetch(`${API_URL}?action=get_blogs`).then(res => res.json()),
                fetch(`${API_URL}?action=get_portfolios`).then(res => res.json()),
                fetch(`${API_URL}?action=get_templates`).then(res => res.json()),
                fetch(`${API_URL}?action=get_messages`).then(res => res.json()),
                fetch(`${API_URL}?action=get_collaborations`).then(res => res.json())
            ]);
            setBlogs(b || []); setPortfolios(p || []); setTemplates(t || []); setMessages(m || []); setCollaborations(c || []);
        } catch (e) {
            console.warn("API Error");
        }
        setLoading(false);
    };

    useEffect(() => {
        if (isLoggedIn) fetchData();
    }, [isLoggedIn, activeTab]);

    // صفحه لاگین
    if (!isLoggedIn) {
        return (
            <div className="admin-login-bg min-h-screen flex items-center justify-center p-4 font-persian" dir="rtl">
                <div className="w-full max-w-md bg-[#18181b]/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative z-10">
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 bg-gradient-to-tr from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-purple-500/30">
                            <Icon name="lock" size={32} />
                        </div>
                        <h1 className="text-2xl font-black text-white mb-2">پنل مدیریت وب‌مانیا</h1>
                        <p className="text-zinc-400 text-sm">وارد حساب مدیریتی خود شوید</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 mr-2">نام کاربری</label>
                            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full p-4 rounded-xl bg-black/40 border border-white/5 focus:border-purple-500 transition-colors text-white text-right outline-none text-sm" dir="ltr" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 mr-2">رمز عبور</label>
                            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-4 rounded-xl bg-black/40 border border-white/5 focus:border-purple-500 transition-colors text-white text-right outline-none text-sm" dir="ltr" />
                        </div>
                        <button disabled={loading} className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-purple-50 transition-all hover:scale-[1.02] active:scale-[0.98] flex justify-center mt-6">
                            {loading ? <Icon name="loader-2" className="animate-spin" /> : "ورود به سیستم"}
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    // پنل اصلی
    return (
        <div className="min-h-screen flex bg-[#050505] text-white font-persian selection:bg-purple-500 selection:text-white" dir="rtl">
            {/* سایدبار */}
            <div className="admin-sidebar flex flex-col p-6">
                <div className="flex items-center gap-3 mb-10 px-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/20">W</div>
                    <div>
                        <div className="font-bold text-lg tracking-tight">وب‌مانیا</div>
                        <div className="text-[10px] text-zinc-500 font-mono">ADMIN PANEL v2.0</div>
                    </div>
                </div>

                <div className="mb-6 px-4">
                    <div className="text-xs font-bold text-zinc-600 mb-4">منوی اصلی</div>
                    <nav className="space-y-1">
                        {[
                            { id: 'dashboard', label: 'داشبورد', icon: 'layout-dashboard' },
                            { id: 'collaborations', label: 'درخواست‌های همکاری', icon: 'users', badge: collaborations.length },
                            { id: 'messages', label: 'پیام‌های پشتیبانی', icon: 'message-square', badge: messages.length },
                        ].map(item => (
                            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full p-3 rounded-xl flex items-center justify-between transition-all group ${activeTab === item.id ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`}>
                                <div className="flex items-center gap-3">
                                    <Icon name={item.icon} size={18} />
                                    <span className="text-sm font-bold">{item.label}</span>
                                </div>
                                {item.badge > 0 && <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{item.badge}</span>}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="mb-6 px-4">
                    <div className="text-xs font-bold text-zinc-600 mb-4">مدیریت محتوا</div>
                    <nav className="space-y-1">
                        {[
                            { id: 'blogs', label: 'مدیریت وبلاگ', icon: 'file-text' },
                            { id: 'portfolios', label: 'نمونه‌کارها', icon: 'briefcase' },
                            { id: 'templates', label: 'محصولات و قالب‌ها', icon: 'layout' },
                        ].map(item => (
                            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full p-3 rounded-xl flex items-center gap-3 transition-all group ${activeTab === item.id ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`}>
                                <Icon name={item.icon} size={18} />
                                <span className="text-sm font-bold">{item.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>

                <button onClick={() => { setIsLoggedIn(false); sessionStorage.removeItem('admin_auth'); }} className="mt-auto flex items-center gap-2 text-red-400 hover:text-red-300 p-4 rounded-xl hover:bg-red-500/10 transition-colors mx-2">
                    <Icon name="log-out" size={18} /> <span className="font-bold text-sm">خروج از حساب</span>
                </button>
            </div>

            {/* محتوای اصلی */}
            <div className="admin-main overflow-y-auto">
                <div className="max-w-7xl mx-auto">
                    <header className="flex justify-between items-center mb-10">
                        <div>
                            <h2 className="text-3xl font-black text-white mb-1">
                                {activeTab === 'dashboard' ? 'داشبورد مدیریتی' :
                                    activeTab === 'blogs' ? 'مدیریت مقالات' :
                                        activeTab === 'portfolios' ? 'مدیریت پروژه‌ها' :
                                            activeTab === 'templates' ? 'فروشگاه قالب' :
                                                activeTab === 'collaborations' ? 'درخواست‌های همکاری' : 'پشتیبانی آنلاین'}
                            </h2>
                            <p className="text-zinc-500 text-sm">خوش آمدید، ادمین</p>
                        </div>
                        <div className="flex gap-3">
                            <button onClick={fetchData} className="admin-refresh-btn p-3 rounded-full bg-[#18181b] border border-white/10 hover:bg-white/10 text-zinc-400 hover:text-white"><Icon name="refresh-cw" size={20} /></button>
                            <div className="h-12 w-12 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold border-2 border-[#050505] shadow-lg">A</div>
                        </div>
                    </header>

                    {activeTab === 'dashboard' && <Dashboard blogs={blogs} portfolios={portfolios} templates={templates} messages={messages} collaborations={collaborations} />}

                    {activeTab === 'blogs' && <CrudTable type="blog" data={blogs} refresh={fetchData}
                        fields={[
                            { name: 'title', label: 'عنوان مقاله', placeholder: 'مثلا: آینده هوش مصنوعی...' },
                            { name: 'excerpt', label: 'خلاصه کوتاه', type: 'textarea', placeholder: 'یک توضیح جذاب برای نمایش در کارت...' },
                            { name: 'content', label: 'محتوای کامل', type: 'textarea', placeholder: 'متن اصلی مقاله...' },
                            { name: 'tags', label: 'تگ‌ها', placeholder: 'Tech, AI, Web' },
                            { name: 'readTime', label: 'زمان مطالعه', placeholder: '۵ دقیقه' },
                            { name: 'image_file', label: 'تصویر شاخص', type: 'file' }
                        ]}
                    />}

                    {activeTab === 'portfolios' && <CrudTable type="portfolio" data={portfolios} refresh={fetchData}
                        fields={[
                            { name: 'title', label: 'عنوان پروژه', placeholder: 'نام برند یا پروژه' },
                            {
                                name: 'category', label: 'دسته‌بندی', type: 'select', options: [
                                    { val: 'shop', txt: 'فروشگاهی' },
                                    { val: 'landing', txt: 'لندینگ پیج' },
                                    { val: 'web3', txt: 'وب ۳ و بلاکچین' },
                                    { val: 'saas', txt: 'SaaS و نرم‌افزار' },
                                    { val: 'dashboard', txt: 'دشبورد مدیریتی' },
                                    { val: 'pwa', txt: 'PWA' }
                                ]
                            },
                            { name: 'link', label: 'لینک مشاهده', placeholder: 'https://...' },
                            { name: 'image_file', label: 'تصویر پروژه', type: 'file' }
                        ]}
                    />}

                    {activeTab === 'templates' && <CrudTable type="template" data={templates} refresh={fetchData}
                        fields={[
                            { name: 'title', label: 'نام قالب', placeholder: 'قالب فروشگاهی دیجی...' },
                            {
                                name: 'category', label: 'دسته‌بندی', type: 'select', options: [
                                    { val: 'shop', txt: 'فروشگاهی' },
                                    { val: 'startup', txt: 'شرکتی / استارتاپ' },
                                    { val: 'personal', txt: 'شخصی / رزومه' }
                                ]
                            },
                            { name: 'price', label: 'قیمت (تومان)', placeholder: '3,500,000' },
                            { name: 'desc', label: 'توضیحات', type: 'textarea', placeholder: 'توضیحات کامل درباره امکانات قالب...' },
                            { name: 'link', label: 'لینک پیش‌نمایش', placeholder: 'https://...' },
                            { name: 'features', label: 'ویژگی‌ها', placeholder: 'ریسپانسیو, پنل مدیریت, درگاه پرداخت' },
                            { name: 'image_file', label: 'تصویر کاور', type: 'file' },
                            { name: 'source_file', label: 'فایل سورس (Zip)', type: 'file' }
                        ]}
                    />}

                    {activeTab === 'messages' && <MessagesList messages={messages} />}
                    {activeTab === 'collaborations' && <CollaborationsList items={collaborations} />}
                </div>
            </div>
        </div>
    );
};

// راه‌اندازی
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminApp />);
