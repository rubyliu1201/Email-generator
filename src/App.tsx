import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Copy, Check, Send, Type, Info, ArrowRight, ExternalLink, Sparkles } from 'lucide-react';

export default function App() {
  const [email, setEmail] = useState('mkt@chatzutang.com');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [copied, setCopied] = useState<'url' | 'html' | null>(null);

  const mailtoUrl = `mailto:${email}${
    subject || body 
      ? `?${subject ? `subject=${encodeURIComponent(subject)}` : ''}${
          subject && body ? '&' : ''
        }${body ? `body=${encodeURIComponent(body)}` : ''}`
      : ''
  }`;

  const htmlSnippet = `<a href="${mailtoUrl}">${email}</a>`;

  const copyToClipboard = (text: string, type: 'url' | 'html') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#1D1D1F] font-sans selection:bg-blue-100">
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

      <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-28">
        {/* Modern Header */}
        <header className="mb-16 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex justify-center mb-6"
          >
            <div className="bg-blue-600 p-3 rounded-2xl shadow-xl shadow-blue-500/20">
              <Mail className="w-8 h-8 text-white" />
            </div>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-b from-gray-900 to-gray-600 bg-clip-text text-transparent"
          >
            Email to Link
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400 font-medium"
          >
            將電子郵件輕鬆轉換為點擊式 URL 或 HTML 程式碼
          </motion.p>
        </header>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-8 lg:grid-cols-5"
        >
          {/* Main Controls - Left Side (3 cols) */}
          <div className="lg:col-span-3 space-y-8">
            <motion.section variants={itemVariants} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/40">
              <div className="flex items-center gap-3 mb-8">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold">1</span>
                <h2 className="font-bold text-gray-900">基本設置</h2>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wider">電子郵件地址</label>
                  <div className="relative group">
                    <input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="hello@example.com"
                      className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl px-5 py-4 outline-none transition-all font-medium text-lg shadow-inner"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:opacity-100 transition-opacity">
                      <Sparkles className="w-5 h-5 text-blue-500" />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                       <Type className="w-4 h-4" /> 郵件主旨 (可選)
                    </label>
                    <input 
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="例如：業務諮詢"
                      className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl px-5 py-4 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                      <Info className="w-4 h-4" /> 預設內文 (可選)
                    </label>
                    <input 
                      type="text"
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      placeholder="你好，我想詢問..."
                      className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl px-5 py-4 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>
            </motion.section>

            <motion.section variants={itemVariants} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/40">
              <div className="flex items-center gap-3 mb-8">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 text-xs font-bold">2</span>
                <h2 className="font-bold text-gray-900">生成結果</h2>
              </div>

              <div className="space-y-6">
                <div className="group relative">
                  <div className="absolute -top-3 left-4 bg-white px-2 py-0.5 text-[10px] font-bold text-emerald-600 border border-emerald-100 rounded shadow-sm z-10">MAILTO URL</div>
                  <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6 font-mono text-sm break-all text-emerald-900 min-h-[80px] flex items-center">
                    {mailtoUrl}
                  </div>
                  <div className="mt-4 flex gap-3">
                    <button 
                      onClick={() => copyToClipboard(mailtoUrl, 'url')}
                      className="flex-1 bg-emerald-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 active:scale-95 transition-all shadow-lg shadow-emerald-500/20 relative"
                    >
                      {copied === 'url' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      複製連結
                    </button>
                    <a 
                      href={mailtoUrl}
                      className="bg-white border-2 border-emerald-600 text-emerald-600 font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-50 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      測試發送
                    </a>
                  </div>
                </div>

                <div className="group relative pt-4">
                  <div className="absolute top-1 left-4 bg-white px-2 py-0.5 text-[10px] font-bold text-gray-400 border border-gray-100 rounded shadow-sm z-10">HTML SNIPPET</div>
                  <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 font-mono text-xs break-all text-gray-500">
                    {htmlSnippet}
                  </div>
                  <button 
                    onClick={() => copyToClipboard(htmlSnippet, 'html')}
                    className="mt-4 w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-black transition-all relative"
                  >
                    {copied === 'html' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    複製 HTML 程式碼
                  </button>
                </div>
              </div>
            </motion.section>
          </div>

          {/* Sidebar / Info - Right Side (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div variants={itemVariants} className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl shadow-blue-500/30">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <ExternalLink className="w-5 h-5" /> 什麼是 Mailto?
              </h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Mailto 是一種 URL 協議，當用戶點擊這類連結時，系統會自動開啟預設的郵件程式（如 Outlook, Gmail, Apple Mail），並自動填入收件人資訊。
              </p>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">✅</div>
                  <div className="text-xs text-blue-50/80 font-medium">支援主旨與內文預填</div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">✅</div>
                  <div className="text-xs text-blue-50/80 font-medium">標準 RFC 2368 格式</div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">✅</div>
                  <div className="text-xs text-blue-50/80 font-medium">跨平台、多裝置穩定支援</div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-gray-100/50 rounded-3xl p-8 border border-dashed border-gray-200">
              <h4 className="font-bold text-gray-400 text-xs uppercase tracking-widest mb-6 text-center">使用提示</h4>
              <div className="space-y-4 text-xs text-gray-500 font-medium italic text-center leading-relaxed">
                "將生成的 HTML 貼在你的網站中，<br />
                讓客戶聯繫你只需一秒鐘。"
              </div>
            </motion.div>
          </div>
        </motion.div>

        <footer className="mt-20 text-center text-gray-300 text-xs font-bold tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Email to Link Utility
        </footer>
      </div>
    </div>
  );
}
