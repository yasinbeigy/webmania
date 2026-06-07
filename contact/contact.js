/* ===== صفحه تماس / فرم همکاری چندمرحله‌ای ===== */
const ContactPage = ({ t }) => {
    const [step, setStep] = useState(0);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({ name: '', phone: '', business: 'startup', description: '', budget: '', idea: '' });

    const isStepValid = () => {
        if (step === 0) return formData.name.length > 2 && formData.phone.length > 9;
        if (step === 1) return formData.description.length > 10;
        if (step === 2) return formData.budget !== '';
        if (step === 3) return formData.idea.length > 10;
        return false;
    };

    const handleNext = () => {
        if (!isStepValid()) return alert("لطفا تمام فیلدها را به درستی پر کنید");
        if (step < 3) setStep(step + 1);
        else handleSubmit();
    };

    const handleSubmit = () => {
        setLoading(true);
        setTimeout(() => {
            console.log("Form Data:", formData);
            setSuccess(true);
            setLoading(false);
        }, 2000);
    };

    return (
        <div className="max-w-4xl mx-auto pt-32 pb-20 px-4 contact-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h1 className="text-5xl font-black mb-6 text-primary">{t.contact.title}</h1>
                    <p className="text-secondary mb-8 text-lg leading-relaxed">{t.contact.subtitle}</p>
                    <div className="space-y-4">
                        <div className="p-4 rounded-2xl bg-surface border border-border flex gap-4 items-center">
                            <div className="bg-accent/20 p-3 rounded-full text-accent"><Icon name="clock" /></div>
                            <div><div className="font-bold text-primary">{t.contact.hours}</div><div className="text-secondary text-sm">{t.contact.hoursVal}</div></div>
                        </div>
                        <div className="p-4 rounded-2xl bg-surface border border-border flex gap-4 items-center">
                            <div className="bg-accent/20 p-3 rounded-full text-accent"><Icon name="send" /></div>
                            <div><div className="font-bold text-primary">تلگرام</div><div className="text-secondary text-sm">@webmania_studio</div></div>
                        </div>
                        {/* اصلاح بخش اینستاگرام به وسیله کد SVG استاندارد */}
                        <div className="p-4 rounded-2xl bg-surface border border-border flex gap-4 items-center">
                            <div className="bg-accent/20 p-3 rounded-full text-accent">
                                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram">
                                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                                </svg>
                            </div>
                            <div><div className="font-bold text-primary">اینستاگرام</div><div className="text-secondary text-sm">@webmania.studio</div></div>
                        </div>
                    </div>
                </div>
                <SpotlightCard className="p-8 bg-card/80 backdrop-blur-xl border-border">
                    {success ? (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8">
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mb-4"><Icon name="check" size={40} /></motion.div>
                            <h3 className="text-2xl font-bold text-primary mb-2">{t.contact.success}</h3>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col">
                            <div className="flex gap-2 mb-8">{[0, 1, 2, 3].map(i => <div key={i} className={`contact-step-bar h-1 flex-1 rounded-full ${i <= step ? 'bg-accent' : 'bg-border'}`} />)}</div>
                            <div className="flex-1">
                                <AnimatePresence mode="wait">
                                    <motion.div key={step} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-4">
                                        <h3 className="text-xl font-bold text-primary mb-4">{t.contact.steps[step]}</h3>
                                        {step === 0 && (<>
                                            <input value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} type="text" placeholder={t.contact.placeholders.name} className="w-full bg-surface border border-border rounded-xl p-4 text-primary focus:border-accent transition-colors placeholder:text-secondary/50 text-right" />
                                            <input value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} type="tel" placeholder={t.contact.placeholders.phone} className="w-full bg-surface border border-border rounded-xl p-4 text-primary focus:border-accent transition-colors placeholder:text-secondary/50 text-right" dir="rtl" />
                                        </>)}
                                        {step === 1 && (<>
                                            <select value={formData.business} onChange={e => setFormData({ ...formData, business: e.target.value })} className="w-full bg-surface border border-border rounded-xl p-4 text-primary focus:border-accent transition-colors">
                                                <option value="startup">استارتاپ</option>
                                                <option value="shop">فروشگاه</option>
                                                <option value="company">شرکت</option>
                                                <option value="personal">شخصی</option>
                                            </select>
                                            <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} rows="3" placeholder={t.contact.placeholders.desc} className="w-full bg-surface border border-border rounded-xl p-4 text-primary focus:border-accent transition-colors placeholder:text-secondary/50"></textarea>
                                        </>)}
                                        {step === 2 && (<div className="grid grid-cols-1 gap-3">{t.contact.budget.map(b => <button key={b} onClick={() => setFormData({ ...formData, budget: b })} className={`p-4 rounded-xl border text-right font-medium transition-all ${formData.budget === b ? 'border-accent bg-accent/10 text-accent' : 'border-border text-primary hover:border-accent/50'}`}>{b}</button>)}</div>)}
                                        {step === 3 && (<textarea value={formData.idea} onChange={e => setFormData({ ...formData, idea: e.target.value })} rows="5" placeholder={t.contact.placeholders.idea} className="w-full bg-surface border border-border rounded-xl p-4 text-primary focus:border-accent transition-colors placeholder:text-secondary/50"></textarea>)}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                            <button onClick={handleNext} disabled={loading} className={`w-full mt-8 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${!isStepValid() ? 'bg-surface text-secondary cursor-not-allowed' : 'bg-primary text-background hover:scale-[1.02]'}`}>{loading ? <Icon name="loader-2" className="animate-spin" /> : (step === 3 ? t.contact.send : t.contact.next)}</button>
                        </div>
                    )}
                </SpotlightCard>
            </div>
        </div>
    );
};

renderPage('contact', ContactPage);