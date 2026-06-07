/* ===== فوتر مینیمال مشترک ===== */
const MinimalFooter = ({ t }) => (
    <footer className="w-full py-8 border-t border-white/5 relative z-10 bg-black/50 backdrop-blur-sm mt-auto pb-28 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* لوگو و نام برند */}
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-black flex items-center justify-center border border-white/10">
                    <img src="../logo.jpg" alt="Web Mania logo" className="w-full h-full object-contain" />
                </div>
                <span className="text-sm font-bold tracking-tight">WEB MANIA</span>
            </div>
            
            {/* متن کپی رایت فارسی */}
            <div className="text-xs text-zinc-500 font-persian">
                تمامی حقوق محفوظ است.
            </div>

            {/* دکمه حریم خصوصی با ارجاع مستقیم */}
            <div>
                <button 
                    onClick={() => window.location.href = '../privacy/index.html'} 
                    className="text-xs text-zinc-500 hover:text-accent transition-colors font-persian"
                >
                    حریم خصوصی (Privacy Policy)
                </button>
            </div>
        </div>
    </footer>
);