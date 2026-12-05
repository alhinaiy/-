import React from 'react';
import { X, Scroll, CheckCircle2, Shield, Swords, Sparkles, MapPin, Cpu } from 'lucide-react';

interface ConstitutionModalProps {
  onClose: () => void;
}

export const ConstitutionModal: React.FC<ConstitutionModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85" dir="rtl">
      <div className="w-full max-w-3xl game-panel rounded-3xl p-5 flex flex-col gap-4 max-h-[92vh] overflow-hidden border-amber-500/40 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Scroll size={22} />
            </div>
            <div>
              <h2 className="text-base font-bold text-amber-200">دستور لعبة حرب الكتائب (Master Design Document)</h2>
              <p className="text-xs text-slate-400">المرجع الأساسي لجميع أنظمة وقواعد وفلسفة اللعبة</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Document Content */}
        <div className="overflow-y-auto space-y-4 pr-1 text-slate-300 text-xs leading-relaxed max-h-[70vh]">
          {/* Article 1 */}
          <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Shield size={16} />
              <span>1. الفلسفة والهوية (Philosophy & Identity)</span>
            </h3>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li><strong>النوع:</strong> استراتيجية بناء قاعدة وحروب عشائر (شبيهة بـ Clash of Clans).</li>
              <li><strong>المنصات:</strong> الويب (WebGL 3D) وتنسيق طولي مريح 9:16 يعمل بيد واحدة.</li>
              <li><strong>المحرك والتقنية:</strong> محاكاة ثلاثية الأبعاد تفاعلية مفتوحة ومتحررة من قيود المحركات التجارية.</li>
              <li><strong>الفلسفة الاقتصادية:</strong> مجانية 100%، لا وجود لـ Pay-to-Win مطلقاً، والترقيات بجهد اللاعب.</li>
              <li><strong>العدالة:</strong> 10 بنّائين مجاناً، حد أقصى للبناء 8 ساعات، وحماية 50% من الموارد تلقائياً.</li>
            </ul>
          </div>

          {/* Article 2 */}
          <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Sparkles size={16} />
              <span>2. الطابع البصري والشخصيات</span>
            </h3>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li><strong>الأسلوب:</strong> إيزومتري ثلاثي الأبعاد (Isometric 3D) بتصميم Low-Poly نظيف ومتقن.</li>
              <li><strong>الألوان:</strong> خلفية داكنة (#0B0E14)، واجهات زجاجية مريحة، وألوان هوية كتائبية ذهبية.</li>
              <li><strong>الشخصيات:</strong> جميع الشخصيات ذكور (أبطال، قادة، جنود، حرفيون) بلا استثناء.</li>
              <li><strong>الواجهة:</strong> عربية بالكامل (RTL)، خط Tajawal، وتصميم مريح لليد.</li>
            </ul>
          </div>

          {/* Article 3 */}
          <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <MapPin size={16} />
              <span>3. الأماكن الـ 25 المقسمة</span>
            </h3>
            <p>
              12 موقعاً للقرى والمقاطعات (القرية الأم، المخيم الأمامي، واحة النخبة، أطلال الحديد...) + 7 ساحات معارك (ساحة الرمل، المضيق الجبلي، الحصن الجليدي...) + 6 أماكن خاصة (خزينة التحالف، كهف التنانين، بوابة الزمن).
            </p>
          </div>

          {/* Article 4 */}
          <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Swords size={16} />
              <span>4. الأبطال الخالدون السبعة (7)</span>
            </h3>
            <p className="text-amber-100">
              1. الملاح الأعظم (قصف مدفعي) • 2. ملك الفرسان (درع يمتص الضرر) • 3. حكيم الأسوار (تجميد الدفاعات) • 4. صياد الليل (إخفاء الجيش) • 5. سيد الرمال (إبطاء الدفاعات) • 6. سيد الجليد (تجميد شامل) • 7. أمير الحديد (درع حديدي).
            </p>
          </div>

          {/* Article 5 */}
          <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Cpu size={16} />
              <span>5. نظام المعارك والحرب التكتيكية</span>
            </h3>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li><strong>مرحلة التخطيط:</strong> 15 ثانية لدراسة القاعدة، تليها 3 دقائق للهجوم.</li>
              <li><strong>الخط الأحمر:</strong> حظر إنزال القوات داخل النطاق الدفاعي الأحمر للعدو.</li>
              <li><strong>نظام النجوم:</strong> ⭐ تدمير قاعة القيادة / ⭐⭐ تدمير 50% / ⭐⭐⭐ تدمير 100%.</li>
              <li><strong>المحاكاة:</strong> حسابات حتمية ثلاثية الأبعاد مع مقذوفات فيزيائية وانفجارات.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
