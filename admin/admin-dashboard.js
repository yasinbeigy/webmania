/* ===== داشبورد و کارت‌های آماری ===== */

const StatCard = ({ title, value, icon, color }) => (
    <div className="p-1 rounded-[2rem] bg-gradient-to-br opacity-100 relative group hover:-translate-y-1 transition-transform duration-300">
        <div className={`absolute inset-0 bg-gradient-to-br ${color} rounded-[2rem] blur-lg opacity-40 group-hover:opacity-60 transition-opacity`}></div>
        <div className="bg-[#18181b] p-6 rounded-[1.8rem] relative h-full flex items-center gap-5 border border-white/5">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg`}>
                <Icon name={icon} size={28} />
            </div>
            <div>
                <div className="text-zinc-400 text-sm font-medium mb-1">{title}</div>
                <div className="text-3xl font-black text-white">{value}</div>
            </div>
        </div>
    </div>
);

const Dashboard = ({ blogs, portfolios, templates, messages, collaborations }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="کل مقالات" value={blogs.length} icon="file-text" color="from-blue-500 to-cyan-400" />
        <StatCard title="پروژه‌های فعال" value={portfolios.length} icon="briefcase" color="from-purple-500 to-pink-500" />
        <StatCard title="قالب‌های فروشگاه" value={templates.length} icon="layout" color="from-orange-500 to-amber-400" />
        <StatCard title="درخواست همکاری" value={collaborations.length} icon="users" color="from-emerald-500 to-green-400" />

        <div className="col-span-full mt-8">
            <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2"><Icon name="activity" className="text-purple-500" /> فعالیت‌های اخیر</h3>
            <div className="bg-[#18181b] rounded-3xl border border-white/5 p-8 flex flex-col items-center justify-center text-zinc-500 h-64">
                <Icon name="bar-chart-2" size={48} className="mb-4 opacity-20" />
                <p>نمودار بازدید سایت به زودی اضافه می‌شود...</p>
            </div>
        </div>
    </div>
);
