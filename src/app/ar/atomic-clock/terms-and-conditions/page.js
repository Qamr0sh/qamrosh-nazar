import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    ArrowRight,
    CheckCircle2,
    Sparkles,
    ShieldCheck,
    Scale,
    CreditCard,
    AlertTriangle,
    Database,
    Mail,
    ExternalLink,
    Building2,
    Clock,
    Languages
} from 'lucide-react';

export const metadata = {
    title: 'شروط الاستخدام - Atomic Clock',
    description:
        'شروط الخدمة الرسمية ومصفوفة مقارنة الباقات لتطبيق Atomic Clock لتتبع العادات، بما في ذلك إقرار صفة التاجر وفق قانون الخدمات الرقمية الأوروبي (DSA).',
    alternates: {
        canonical: 'https://www.qamroshnazar.com/ar/atomic-clock/terms-and-conditions/',
        languages: {
            en: 'https://www.qamroshnazar.com/atomic-clock/terms-and-conditions/',
            ar: 'https://www.qamroshnazar.com/ar/atomic-clock/terms-and-conditions/',
        },
    },
    openGraph: {
        locale: 'ar_AR',
        title: 'شروط الاستخدام - Atomic Clock',
        description:
            'شروط الخدمة الرسمية ومصفوفة مقارنة الباقات لتطبيق Atomic Clock لتتبع العادات، بما في ذلك إقرار صفة التاجر وفق قانون الخدمات الرقمية الأوروبي (DSA).',
    },
};

export default function AtomicClockTermsAndConditionsAR() {
    return (
        <div
            dir="rtl"
            lang="ar"
            className="min-h-screen bg-[#03050B] text-slate-100 overflow-x-hidden selection:bg-[#BC13FE] selection:text-white"
        >
            {/* Ambient Background Glows */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-b from-[#BC13FE]/10 via-[#D4AF37]/10 to-transparent blur-3xl opacity-60" />
                <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-[#00F3FF]/5 blur-3xl" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#BC13FE]/5 blur-3xl" />
            </div>

            {/* Sticky Navigation Bar */}
            <nav className="sticky top-0 w-full z-50 bg-[#03050B]/85 backdrop-blur-xl border-b border-white/10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <Link
                            href="/atomic-clock"
                            className="inline-flex items-center justify-center p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#D4AF37]/40 transition-all group"
                            title="العودة إلى Atomic Clock"
                        >
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-0.5 group-hover:text-[#D4AF37] transition-all" />
                        </Link>

                        <div className="flex items-center gap-3">
                            <div className="relative w-9 h-9 ring-1 ring-[#D4AF37]/30 rounded-xl p-1 bg-white/[0.04]">
                                <Image
                                    src="/atomic_clock/logos/logos%20with%20varient/dark_mode_logo.png"
                                    alt="شعار Atomic Clock"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <span
                                    dir="ltr"
                                    className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#FCEB92] to-[#BC13FE]"
                                >
                                    Atomic Clock
                                </span>
                                <span className="hidden sm:inline-block text-[11px] text-slate-400 font-medium">
                                    الشروط القانونية
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Language Switcher */}
                        <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
                            <Link
                                href="/atomic-clock/terms-and-conditions"
                                className="px-2.5 py-1 rounded-lg text-slate-400 hover:text-white transition-colors"
                                title="English Version"
                            >
                                EN
                            </Link>
                            <span className="px-2.5 py-1 rounded-lg bg-[#D4AF37] text-black font-semibold shadow-sm">
                                العربية
                            </span>
                        </div>

                        <Link
                            href="/ar/atomic-clock/privacy-policy"
                            className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors hidden sm:block"
                        >
                            سياسة الخصوصية
                        </Link>
                        <Link
                            href="/atomic-clock/trader-status"
                            className="text-xs font-semibold text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-3 py-1.5 rounded-lg hover:bg-[#D4AF37]/20 transition-all inline-flex items-center gap-1.5"
                        >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">إقرار التاجر (DSA)</span>
                            <span className="md:hidden">DSA</span>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Container */}
            <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
                {/* Hero Header */}
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#D4AF37] text-xs font-semibold">
                        <Sparkles className="w-3.5 h-3.5" />
                        شروط نظام العادات القائم على الهوية
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#FCEB92] to-[#BC13FE] pb-2">
                        شروط الاستخدام
                    </h1>

                    <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
                        الشروط الملزمة التي تحكم استخدام تطبيق{' '}
                        <span dir="ltr" className="text-white font-medium inline-block">
                            Atomic Clock
                        </span>
                        ، وخطط الاشتراك والفوترة داخل التطبيق، والتخزين المحلي المعزول دون إنترنت، وحقوق حماية المستهلك في الاتحاد الأوروبي.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs text-slate-400">
                        <span className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/10">
                            المعرّف:{' '}
                            <code dir="ltr" className="text-[#00F3FF] font-mono inline-block">
                                online.qamrosh.atomicclock
                            </code>
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/10">
                            تاريخ السريان: نوفمبر 2026
                        </span>
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-1.5 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            متوافق مع DSA و GDPR
                        </span>
                    </div>

                    {/* Language Switch Notice Banner */}
                    <div className="max-w-xl mx-auto p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                        <div className="flex items-center gap-2">
                            <Languages className="w-4 h-4 text-[#D4AF37]" />
                            <span>أنت تقرأ النسخة العربية الرسمية من شروط الاستخدام.</span>
                        </div>
                        <Link
                            href="/atomic-clock/terms-and-conditions"
                            dir="ltr"
                            className="text-[#00F3FF] hover:text-white underline underline-offset-2 transition-colors font-medium"
                        >
                            View in English &rarr;
                        </Link>
                    </div>
                </div>

                {/* Core Architecture Highlights */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                        <div className="text-[11px] font-bold text-[#00F3FF]">التخزين على الجهاز أولاً</div>
                        <div className="text-white font-medium text-sm">قاعدة بيانات SQLite محلية</div>
                        <p className="text-slate-400 text-xs leading-relaxed">تبقى جميع سجلات عاداتك محلياً بالكامل على جهازك</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                        <div className="text-[11px] font-bold text-[#BC13FE]">دون تتبع على الخوادم</div>
                        <div className="text-white font-medium text-sm">دون الحاجة لحساب</div>
                        <p className="text-slate-400 text-xs leading-relaxed">لا حاجة لبريد إلكتروني أو كلمات مرور أو تتبع سلوكي</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                        <div className="text-[11px] font-bold text-[#D4AF37]">تسعير عادل وشفاف</div>
                        <div className="text-white font-medium text-sm">فوترة عبر المتجر الرسمي</div>
                        <p className="text-slate-400 text-xs leading-relaxed">الاشتراكات مُدارة عبر Google Play و RevenueCat</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                        <div className="text-[11px] font-bold text-emerald-400">لوائح الاتحاد الأوروبي</div>
                        <div className="text-white font-medium text-sm">صفة تاجر مُعلنة</div>
                        <p className="text-slate-400 text-xs leading-relaxed">مُتحقق وفق قانون الخدمات الرقمية الأوروبي</p>
                    </div>
                </div>

                {/* Document Body Sections */}
                <div className="space-y-6">
                    {/* Section 1 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 hover:border-[#D4AF37]/30 transition-all space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 1</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    قبول الشروط
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-3 ps-0 sm:ps-13">
                            <p>
                                بتنزيل تطبيق <strong dir="ltr" className="inline-block">Atomic Clock</strong> أو تشغيله أو شراء أي اشتراك فيه أو استخدامه، فإنك تقر بأنك قد قرأت شروط الاستخدام هذه وفهمتها ووافقت على الالتزام بها. إذا كنت لا توافق على هذه الشروط، يرجى التوقف عن استخدام التطبيق.
                            </p>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 hover:border-[#D4AF37]/30 transition-all space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#00F3FF]/10 border border-[#00F3FF]/20 flex items-center justify-center text-[#00F3FF] flex-shrink-0">
                                <Clock className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 2</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    وصف الخدمة
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-3 ps-0 sm:ps-13">
                            <p>
                                تطبيق <strong dir="ltr" className="inline-block">Atomic Clock</strong> هو أداة إنتاجية متقدمة مصممة للتطوير الشخصي القائم على الهوية وتنفيذ العادات اليومية بانتظام. تشمل الميزات الأساسية ما يلي:
                            </p>
                            <ul className="space-y-2.5 text-sm text-slate-300">
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-[#00F3FF] mt-1 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">خرائط الهوية الحرارية (Identity Heatmaps):</strong> مؤشرات بصرية دقيقة تعرض سلاسل الاستمرارية وكثافة التزامك بعاداتك.
                                    </span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-[#00F3FF] mt-1 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">تكديس العادات الذرية (Atomic Habit Stacking):</strong> محركات تنبيه عالية الدقة تعتمد على مُجدولات المنبهات الدقيقة الأصلية في نظام Android.
                                    </span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-[#00F3FF] mt-1 flex-shrink-0" />
                                    <span>
                                        <strong className="text-white">خزنة محلية خاصة دون إنترنت:</strong> عزل كامل لقاعدة البيانات على جهازك دون أي مزامنة خلفية أو إرسال بيانات عن بُعد.
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#BC13FE]/10 via-white/[0.02] to-white/[0.01] border border-[#BC13FE]/30 shadow-[0_10px_35px_rgba(188,19,254,0.04)] space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#BC13FE]/20 border border-[#BC13FE]/40 flex items-center justify-center text-[#BC13FE] flex-shrink-0">
                                <CreditCard className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#BC13FE]/20 text-[#BC13FE] text-[10px] font-bold mb-1">
                                    <Sparkles className="w-3 h-3" /> الباقات التجارية
                                </div>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    الاشتراكات والمدفوعات والتراخيص
                                </h2>
                            </div>
                        </div>

                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-4 ps-0 sm:ps-13">
                            <p>
                                يوفر تطبيق <strong dir="ltr" className="inline-block">Atomic Clock</strong> باقة مجانية دائمة، إلى جانب ترقيات اختيارية للنسخة الاحترافية (Pro) تشمل الاشتراك الشهري بسعر <span dir="ltr" className="inline-block font-semibold text-white">$0.99</span>، والسنوي بسعر <span dir="ltr" className="inline-block font-semibold text-white">$9.99</span>، والوصول مدى الحياة بسعر <span dir="ltr" className="inline-block font-semibold text-white">$29.99</span>، مما يتيح التحليلات العميقة (Deep Insights)، والسمات الفاخرة المخصصة، وسجل السلاسل غير المحدود.
                            </p>

                            <div className="space-y-3 pt-2 text-sm text-slate-300">
                                <p>
                                    <strong className="text-white">معالجة المدفوعات:</strong> تُدار جميع الاشتراكات داخل التطبيق ومشتريات الوصول مدى الحياة عبر خدمة <strong dir="ltr" className="inline-block">RevenueCat</strong> وتُحصّل بأمان من خلال متجر <strong dir="ltr" className="inline-block">Google Play Store</strong> (أو <strong dir="ltr" className="inline-block">Apple App Store</strong>). لا يتلقى المطور ولا يطّلع ولا يحتفظ بأي من بيانات بطاقتك الائتمانية أو معلوماتك المالية.
                                </p>
                                <p>
                                    <strong className="text-white">الإلغاء والتجديد التلقائي:</strong> تتجدد الاشتراكات تلقائياً وفق الدورة المختارة ما لم تقم بإلغائها من إعدادات حسابك في متجر التطبيقات قبل موعد التجديد بمدة لا تقل عن 24 ساعة.
                                </p>
                                <p>
                                    <strong className="text-white">استرداد الأموال وحقوق المستهلك:</strong> تُعالج طلبات استرداد الأموال حصرياً عبر متجر Google Play (أو Apple App Store) وفقاً لسياسات الاسترداد القياسية للمتجر والقوانين الإقليمية المعمول بها.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-amber-500/[0.03] border border-amber-500/20 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
                                <AlertTriangle className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-amber-400">إخلاء مسؤولية هام</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    ليس استشارة طبية أو نفسية
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed ps-0 sm:ps-13 space-y-2">
                            <p>
                                تطبيق <strong dir="ltr" className="inline-block">Atomic Clock</strong> هو أداة مخصصة للإنتاجية وتنظيم العادات السلوكية فقط. نحن <strong className="text-white">لسنا</strong> مقدمي خدمات طبية أو رعاية صحية أو علاج نفسي. يجب عدم تفسير التطبيق أو أي من محتوياته على أنه تشخيص سريري أو علاج طبي أو تدخل صحي.
                            </p>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 hover:border-[#D4AF37]/30 transition-all space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                                <Database className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 5</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    مسؤولية البيانات المحلية والنسخ الاحتياطي
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed ps-0 sm:ps-13 space-y-3">
                            <p>
                                نظراً لأن تطبيق <strong dir="ltr" className="inline-block">Atomic Clock</strong> يخزّن جميع بياناتك محلياً على جهازك فقط داخل مجلد SQLite معزول دون أي خوادم خارجية لجمع البيانات، فإنك تتحمل المسؤولية الكاملة عن حفظ نسخ احتياطية من قاعدة بياناتك عبر ميزات التصدير الأصلية داخل التطبيق أو النسخ الاحتياطي السحابي لنظام جهازك:
                            </p>
                            <code
                                dir="ltr"
                                className="block bg-white/[0.03] px-4 py-3 rounded-xl border border-white/5 text-xs text-slate-400 font-mono overflow-x-auto text-left"
                            >
                                /data/data/online.qamrosh.atomicclock/databases/atomic_clock.db
                            </code>
                        </div>
                    </section>

                    {/* Section 6 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 hover:border-[#D4AF37]/30 transition-all space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 flex-shrink-0">
                                <Scale className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 6</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    حدود المسؤولية
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed ps-0 sm:ps-13 space-y-2">
                            <p>
                                يُقدَّم تطبيق <strong dir="ltr" className="inline-block">Atomic Clock</strong> «كما هو» دون أي ضمانات من أي نوع، صريحة كانت أم ضمنية. وإلى أقصى حد يسمح به القانون المعمول به، لا يتحمل المطور أي مسؤولية عن أي أضرار غير مباشرة أو عرضية أو تبعية ناتجة عن استخدامك للتطبيق أو عدم قدرتك على الوصول إليه.
                            </p>
                        </div>
                    </section>

                    {/* Section 7: Trader Status & EU Digital Services Act */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#120B20] via-[#05060E] to-[#161208] border-2 border-[#D4AF37]/40 shadow-[0_15px_40px_rgba(212,175,55,0.08)] space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold mb-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        متطلبات المادتين 30 و 31 من قانون الخدمات الرقمية الأوروبي (DSA)
                                    </div>
                                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                                        7. إقرار صفة التاجر وقانون الخدمات الرقمية الأوروبي
                                    </h2>
                                </div>
                            </div>

                            <Link
                                href="/atomic-clock/trader-status"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#BC13FE] text-black font-bold text-xs hover:opacity-95 transition-all self-start sm:self-auto cursor-pointer shadow-lg shadow-[#D4AF37]/20"
                            >
                                <span>عرض الإقرار الكامل</span>
                                <ExternalLink className="w-3.5 h-3.5 text-black" />
                            </Link>
                        </div>

                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                            عملاً باللائحة الأوروبية رقم <span dir="ltr" className="inline-block">(EU) 2022/2065</span> (قانون الخدمات الرقمية) وأحكام حقوق المستهلك في الاتحاد الأوروبي المطبّقة على متجر Google Play، يُقر المطور رسمياً بـ <strong className="text-white">صفة التاجر (Trader Status)</strong> فيما يتعلق بتطبيق <strong dir="ltr" className="inline-block">Atomic Clock</strong> والعروض التجارية الرقمية والاشتراكات داخل التطبيق.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-4 text-xs">
                            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5">
                                <div className="flex items-center gap-2 text-slate-400 font-semibold">
                                    <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" /> الهوية القانونية للتاجر
                                </div>
                                <div className="text-white text-sm font-semibold">قمرش علي نزار (Qamrosh Ali Nazar)</div>
                                <div className="text-slate-400">مؤسسة فردية / مهندس تطبيقات جوال مستقل</div>
                            </div>

                            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5">
                                <div className="flex items-center gap-2 text-slate-400 font-semibold">
                                    <Mail className="w-3.5 h-3.5 text-[#BC13FE]" /> نقطة الاتصال الرسمية (DSA)
                                </div>
                                <a
                                    href="mailto:qamrosh.dev@gmail.com"
                                    dir="ltr"
                                    className="text-[#BC13FE] font-mono text-sm hover:underline inline-block"
                                >
                                    qamrosh.dev@gmail.com
                                </a>
                                <div className="text-slate-400">نقطة الاتصال الموحدة وفق المادتين 11 و 12</div>
                            </div>
                        </div>

                        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-400 leading-relaxed space-y-2">
                            <p>
                                <strong className="text-white">إشعار حقوق المستهلك والتسليم الرقمي:</strong> امتثالاً لتوجيه حقوق المستهلك في الاتحاد الأوروبي <span dir="ltr" className="inline-block">(2011/83/EU)</span>، يُقر مشترو باقات Atomic Clock Pro أو ترخيص مدى الحياة بأن الميزات الرقمية تُفعَّل فوراً عند تأكيد الدفع. وتُدار طلبات الانسحاب القانوني واسترداد الأموال عبر قنوات الفوترة الرسمية لمتجر Google Play.
                            </p>
                        </div>
                    </section>

                    {/* Section 8: Legal Inquiries */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#00F3FF]/10 border border-[#00F3FF]/20 flex items-center justify-center text-[#00F3FF] flex-shrink-0">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 8</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    التواصل والاستفسارات القانونية
                                </h2>
                            </div>
                        </div>

                        <div className="ps-0 sm:ps-13 space-y-3 text-sm text-slate-300">
                            <p>
                                لأي استفسارات تتعلق بشروط الاستخدام هذه، أو ببيانات المطور، أو لأي توضيحات تقنية، يرجى التواصل معنا عبر البريد الإلكتروني الرسمي:
                            </p>
                            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white font-mono text-sm">
                                <Mail className="w-4 h-4 text-[#BC13FE]" />
                                <a
                                    href="mailto:qamrosh.dev@gmail.com"
                                    dir="ltr"
                                    className="text-[#BC13FE] hover:underline"
                                >
                                    qamrosh.dev@gmail.com
                                </a>
                            </div>
                        </div>
                    </section>
                </div>

                {/* The Premium Plan Matrix */}
                <div className="pt-10 border-t border-white/10 space-y-10">
                    <div className="text-center space-y-4">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold">
                            مصفوفة الباقات الرسمية
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white">مقارنة الباقات والخطط</h2>
                        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto font-light leading-relaxed">
                            تخضع جميع الترقيات والتزامات الاشتراك المتكرر ومشتريات مدى الحياة قانونياً لأحكام القسم 3 من شروط الاستخدام هذه.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                        {/* Free Card */}
                        <div className="relative group rounded-2xl border border-white/10 bg-white/[0.015] p-6 transition-all hover:border-white/20 flex flex-col justify-between">
                            <div>
                                <div className="text-slate-500 font-bold text-[11px] mb-1">الباقة المجانية</div>
                                <h3 className="text-lg font-bold text-white mb-2">الأساسية</h3>
                                <div className="text-2xl font-bold text-white my-4 flex items-baseline gap-2">
                                    <span dir="ltr">$0</span>
                                    <span className="text-xs font-normal text-slate-500">مجانية للأبد</span>
                                </div>
                                <ul className="space-y-3 pt-4 border-t border-white/5 text-xs text-slate-400 font-light">
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-slate-500 flex-shrink-0" />
                                        <span>تتبع أساسي غير محدود للعادات</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-slate-500 flex-shrink-0" />
                                        <span>محركات تنبيه ومنبهات النظام</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-slate-500 flex-shrink-0" />
                                        <span>قاعدة بيانات SQLite محلية دون إنترنت</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Monthly Card */}
                        <div className="relative group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-[#00F3FF]/40 flex flex-col justify-between">
                            <div>
                                <div className="text-[#00F3FF] font-bold text-[11px] mb-1 flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" /> الباقة الاحترافية
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">الاحترافية الشهرية</h3>
                                <div className="text-2xl font-bold text-white my-4 flex items-baseline gap-2">
                                    <span dir="ltr">$0.99</span>
                                    <span className="text-xs font-normal text-slate-400">/ شهرياً</span>
                                </div>
                                <ul className="space-y-3 pt-4 border-t border-white/5 text-xs text-slate-300 font-light">
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[#00F3FF] flex-shrink-0" />
                                        <span>
                                            <b className="text-white">تحليلات عميقة</b> ورسوم بيانية للاتجاهات
                                        </span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[#00F3FF] flex-shrink-0" />
                                        <span>
                                            <b className="text-white">سمات مخصصة</b> وتصاميم فاخرة
                                        </span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[#00F3FF] flex-shrink-0" />
                                        <span>
                                            <b className="text-white">سجل غير محدود</b> لروتينك اليومي
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Annual Card */}
                        <div className="relative group rounded-2xl border border-[#BC13FE]/40 bg-[#080714] p-6 transition-all flex flex-col justify-between shadow-[0_10px_30px_rgba(188,19,254,0.06)] hover:border-[#BC13FE]">
                            <div className="absolute top-0 end-6 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#BC13FE] to-[#D4AF37] text-black text-[10px] font-bold">
                                وفّر 15%
                            </div>
                            <div>
                                <div className="text-[#BC13FE] font-bold text-[11px] mb-1 flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" /> الأكثر شيوعاً
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">الاحترافية السنوية</h3>
                                <div className="text-2xl font-bold text-white my-4 flex items-baseline gap-2">
                                    <span dir="ltr">$9.99</span>
                                    <span className="text-xs font-normal text-slate-400">/ سنوياً</span>
                                </div>
                                <ul className="space-y-3 pt-4 border-t border-white/5 text-xs text-slate-300 font-light">
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[#BC13FE] flex-shrink-0" />
                                        <span>
                                            <b className="text-white">تحليلات عميقة</b> ورسوم بيانية (وصول لمدة سنة)
                                        </span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[#BC13FE] flex-shrink-0" />
                                        <span>
                                            <b className="text-white">سمات مخصصة</b> وتصاميم فاخرة (وصول لمدة سنة)
                                        </span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[#BC13FE] flex-shrink-0" />
                                        <span>
                                            <b className="text-white">سجل غير محدود</b> لروتينك اليومي (وصول لمدة سنة)
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Lifetime Card */}
                        <div className="relative group rounded-2xl border border-[#D4AF37]/50 bg-[#0B0A12] p-6 transition-all flex flex-col justify-between shadow-[0_10px_30px_rgba(212,175,55,0.08)] hover:border-[#D4AF37]">
                            <div className="absolute top-0 end-6 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#BC13FE] to-[#D4AF37] text-black text-[10px] font-bold">
                                أفضل قيمة
                            </div>
                            <div>
                                <div className="text-[#D4AF37] font-bold text-[11px] mb-1 flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" /> باقة مدى الحياة
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">الاحترافية مدى الحياة</h3>
                                <div className="text-2xl font-bold text-white my-4 flex items-baseline gap-2">
                                    <span dir="ltr">$29.99</span>
                                    <span className="text-xs font-normal text-slate-400">دفعة واحدة</span>
                                </div>
                                <ul className="space-y-3 pt-4 border-t border-white/5 text-xs text-slate-300 font-light">
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                                        <span>
                                            <b className="text-white">تحليلات عميقة</b> ورسوم بيانية (وصول مدى الحياة)
                                        </span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                                        <span>
                                            <b className="text-white">سمات مخصصة</b> وتصاميم فاخرة (وصول مدى الحياة)
                                        </span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                                        <span>
                                            <b className="text-white">سجل غير محدود</b> لروتينك اليومي (وصول مدى الحياة)
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="pt-12 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-6 text-xs text-slate-500">
                    <div className="flex items-center gap-3">
                        <div className="relative w-6 h-6 ring-1 ring-white/20 rounded-lg p-0.5 bg-white/[0.04]">
                            <Image
                                src="/atomic_clock/logos/logos%20with%20varient/dark_mode_logo.png"
                                alt="شعار Atomic Clock"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span>&copy; {new Date().getFullYear()} Atomic Clock. جميع الحقوق محفوظة.</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <Link href="/atomic-clock" className="hover:text-white transition-colors">
                            نظرة عامة على التطبيق
                        </Link>
                        <span className="text-white/20">&bull;</span>
                        <Link href="/ar/atomic-clock/privacy-policy" className="hover:text-white transition-colors">
                            سياسة الخصوصية
                        </Link>
                        <span className="text-white/20">&bull;</span>
                        <Link href="/atomic-clock/terms-and-conditions" className="hover:text-[#00F3FF] transition-colors">
                            English (EN)
                        </Link>
                        <span className="text-white/20">&bull;</span>
                        <Link href="/atomic-clock/trader-status" className="text-[#D4AF37] hover:underline font-medium">
                            إقرار التاجر
                        </Link>
                        <span className="text-white/20">&bull;</span>
                        <Link href="/" className="hover:text-white transition-colors">
                            معرض الأعمال
                        </Link>
                    </div>
                </footer>
            </main>
        </div>
    );
}
