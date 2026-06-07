/* ===== ویجت پشتیبانی شناور (چت) ===== */
const SupportWidget = ({ t }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState('register');
    const [userData, setUserData] = useState({ name: '', phone: '' });
    const [messages, setMessages] = useState([{ id: 1, text: 'سلام! 👋\nبه وب‌مانیا خوش اومدی.\nچطور میتونم کمکت کنم؟', isUser: false, time: 'الان' }]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isOpen, step]);

    const handleRegister = () => { if (userData.name && userData.phone.length >= 10) setStep('chat'); };

    const handleSend = () => {
        if (!inputText.trim()) return;
        const newMsg = { id: Date.now(), text: inputText, isUser: true, time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) };
        setMessages(prev => [...prev, newMsg]);
        setInputText('');
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, { id: Date.now() + 1, text: 'پیام شما دریافت شد. کارشناسان فنی ما به زودی پاسخ میدن.', isUser: false, time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) }]);
        }, 2000);
    };

    return (
        <div className="fixed bottom-6 left-6 z-[50] flex flex-col items-start gap-4" dir="ltr">
            <AnimatePresence>
                {isOpen && (
                    <motion.div initial={{ opacity: 0, scale: 0.5, x: -20, y: 20 }} animate={{ opacity: 1, scale: 1, x: 0, y: 0 }} exit={{ opacity: 0, scale: 0.5, x: -20, y: 20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="w-[350px] max-w-[calc(100vw-48px)] h-[500px] max-h-[calc(100dvh-100px)] bg-surface border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-2 font-persian origin-bottom-left">
                        <div className="bg-accent p-4 flex items-center justify-between text-white shrink-0 relative overflow-hidden" dir="rtl">
                            <div className="absolute inset-0 bg-gradient-to-r from-accent to-purple-600"></div>
                            <div className="relative z-10 flex items-center gap-3"><div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"><Icon name="headset" size={20} /></div><div><div className="font-bold">پشتیبانی وب‌مانیا</div><div className="text-xs opacity-90 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>آنلاین</div></div></div>
                            <button onClick={() => setIsOpen(false)} className="relative z-10 text-white/80 hover:text-white"><Icon name="x" size={20} /></button>
                        </div>
                        <div className="flex-1 overflow-y-auto bg-[#0f0f0f] relative flex flex-col" dir="rtl">
                            {step === 'register' ? (
                                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10">
                                    <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-4 text-accent"><Icon name="user-circle-2" size={40} /></div>
                                    <h3 className="text-lg font-bold text-primary mb-2">شروع گفتگو</h3><p className="text-secondary text-sm mb-6">برای ارتباط با پشتیبانی، لطفا مشخصات خود را وارد کنید.</p>
                                    <div className="w-full space-y-3">
                                        <input type="text" placeholder="نام و نام خانوادگی" value={userData.name} onChange={e => setUserData({ ...userData, name: e.target.value })} className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:border-accent outline-none text-right" />
                                        <input type="tel" placeholder="شماره موبایل" value={userData.phone} onChange={e => setUserData({ ...userData, phone: e.target.value })} className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:border-accent outline-none text-right" style={{ direction: 'rtl' }} />
                                        <button onClick={handleRegister} disabled={!userData.name || userData.phone.length < 10} className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${userData.name && userData.phone.length >= 10 ? 'bg-accent text-white hover:bg-accent/90' : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'}`}>شروع چت <Icon name="arrow-left" size={16} /></button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex-1 p-4 space-y-4 z-10 flex flex-col">
                                    {messages.map((msg) => <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={msg.id} className={`flex ${msg.isUser ? 'justify-start' : 'justify-end'}`}><div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${msg.isUser ? 'bg-accent text-white rounded-tr-sm' : 'bg-zinc-800 text-zinc-200 rounded-tl-sm'}`}>{msg.text}<div className={`text-[10px] mt-1 opacity-60 ${msg.isUser ? 'text-left' : 'text-right'}`}>{msg.time}</div></div></motion.div>)}
                                    {isTyping && <div className="flex justify-end"><div className="bg-zinc-800 p-3 rounded-2xl rounded-tl-sm flex gap-1"><span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"></span><span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span><span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span></div></div>}
                                    <div ref={messagesEndRef} />
                                </div>
                            )}
                        </div>
                        {step === 'chat' && <div className="p-3 bg-surface border-t border-border flex items-center gap-2 shrink-0" dir="rtl"><button className="p-2 text-secondary hover:text-accent transition-colors"><Icon name="paperclip" size={20} /></button><input type="text" value={inputText} onChange={e => setInputText(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} placeholder="پیام خود را بنویسید..." className="flex-1 bg-zinc-900 border-none rounded-xl px-3 py-2 text-sm focus:ring-1 focus:ring-accent outline-none text-right" />{inputText ? <button onClick={handleSend} className="p-2 bg-accent text-white rounded-full hover:scale-110 transition-transform"><Icon name="send" size={18} /></button> : <button className="p-2 text-secondary hover:text-accent transition-colors"><Icon name="mic" size={20} /></button>}</div>}
                    </motion.div>
                )}
            </AnimatePresence>
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsOpen(!isOpen)} className="group relative w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white shadow-lg shadow-accent/40 z-50 cursor-pointer">
                <span className="absolute inset-0 rounded-full border-2 border-accent animate-ping opacity-75 pointer-events-none"></span>
                <div className="transition-transform duration-300 group-hover:rotate-12">{isOpen ? <Icon name="x" size={28} /> : <Icon name="message-circle" size={28} />}</div>
            </motion.button>
        </div>
    );
};
