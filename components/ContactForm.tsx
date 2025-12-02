import React, { useState } from 'react';
import { FormStatus, ServiceRequest } from '../types';
import { CONTACT_EMAIL } from '../constants';
import { NeonButton } from './ui/NeonButton';
import { Send, Smartphone, CheckCircle } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ServiceRequest>({
    fullName: '',
    email: '',
    phone: '',
    requestDescription: '',
    offeredPrice: ''
  });

  const [status, setStatus] = useState<FormStatus>(FormStatus.IDLE);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(FormStatus.SUBMITTING);

    // Simulate network delay
    setTimeout(() => {
      // Construct mailto link
      const subject = encodeURIComponent(`פנייה חדשה בלאק פריידיי מאת: ${formData.fullName}`);
      const body = encodeURIComponent(
        `שם מלא: ${formData.fullName}\n` +
        `אימייל: ${formData.email}\n` +
        `טלפון: ${formData.phone}\n` +
        `הצעה למחיר: ${formData.offeredPrice}\n\n` +
        `תיאור הבקשה:\n${formData.requestDescription}`
      );

      const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      
      // Open default mail client
      window.location.href = mailtoLink;
      
      setStatus(FormStatus.SUCCESS);
      
      // Reset form after delay
      setTimeout(() => {
        setStatus(FormStatus.IDLE);
        setFormData({
            fullName: '',
            email: '',
            phone: '',
            requestDescription: '',
            offeredPrice: ''
        });
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact-form" className="w-full py-20 px-4 bg-slate-900/50">
      <div className="max-w-3xl mx-auto">
        <div className="bg-slate-800/40 backdrop-blur-md rounded-2xl border border-slate-700 p-6 md:p-10 shadow-2xl">
          
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-2">אז מה בונים היום?</h2>
            <p className="text-slate-400">מלאו את הפרטים והסכום שאתם רוצים לשלם</p>
          </div>

          {status === FormStatus.SUCCESS ? (
            <div className="flex flex-col items-center justify-center text-center py-10 space-y-4 animate-fadeIn">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mb-4">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-white">הפרטים נשלחו בהצלחה!</h3>
              <p className="text-slate-300 max-w-md">
                פתיחת המייל שלך אמורה להתבצע אוטומטית. אם לא, המידע נשמר. 
                <br />
                אחזור אליך בהקדם האפשרי.
              </p>
              <button 
                onClick={() => setStatus(FormStatus.IDLE)}
                className="text-purple-400 hover:text-purple-300 underline mt-4"
              >
                שלח פנייה נוספת
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300" htmlFor="fullName">שם מלא</label>
                  <input
                    required
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    placeholder="ישראל ישראלי"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300" htmlFor="phone">מספר טלפון</label>
                  <input
                    required
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    placeholder="050-0000000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300" htmlFor="email">כתובת מייל</label>
                <input
                  required
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                  placeholder="email@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300" htmlFor="requestDescription">מה תרצו שהבינה תעשה עבורכם?</label>
                <textarea
                  required
                  id="requestDescription"
                  name="requestDescription"
                  value={formData.requestDescription}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                  placeholder="אני צריך בוט שיענה ללקוחות בוואטסאפ..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-300" htmlFor="offeredPrice">כמה אתם מוכנים לשלם? (בשקלים)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">₪</span>
                  <input
                    required
                    type="number"
                    id="offeredPrice"
                    name="offeredPrice"
                    value={formData.offeredPrice}
                    onChange={handleChange}
                    min="1"
                    className="w-full bg-slate-900/80 border border-purple-500/50 rounded-lg px-4 py-3 pl-10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-bold text-lg"
                    placeholder="500"
                  />
                </div>
                <p className="text-xs text-slate-400 mt-1">* התשלום יתבצע רק לאחר תיאום וסגירת העסקה.</p>
              </div>

              <div className="pt-4">
                <NeonButton 
                  type="submit" 
                  className="w-full h-14 text-lg"
                  isLoading={status === FormStatus.SUBMITTING}
                >
                  שלח הצעה לבר
                  <Send className="w-5 h-5 mr-2 rotate-180" />
                </NeonButton>
              </div>

            </form>
          )}

          {/* Payment Info Footer inside form card */}
          <div className="mt-8 pt-8 border-t border-slate-700/50 flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-2 text-slate-300 bg-slate-900/50 px-5 py-3 rounded-full border border-slate-700/50">
               <Smartphone className="w-5 h-5 text-purple-400" />
               <span className="font-medium">אפשר לשלם גם בביט</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};