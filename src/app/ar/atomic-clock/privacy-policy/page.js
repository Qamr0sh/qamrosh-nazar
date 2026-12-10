import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    ArrowRight,
    Lock,
    Database,
    HardDrive,
    CreditCard,
    Bell,
    ShieldCheck,
    Globe,
    RefreshCw,
    Mail,
    Languages
} from 'lucide-react';

export const metadata = {
    title: 'سياسة الخصوصية - Atomic Clock',
    description:
        'سياسة الخصوصية الحديثة التي تضع خصوصيتك أولاً لتطبيق Atomic Clock لتتبع العادات وتخزين البيانات محلياً بالكامل.',
    alternates: {
        canonical: 'https://www.qamroshnazar.com/ar/atomic-clock/privacy-policy/',
        languages: {
            en: 'https://www.qamroshnazar.com/atomic-clock/privacy-policy/',
            ar: 'https://www.qamroshnazar.com/ar/atomic-clock/privacy-policy/',
        },
    },
    openGraph: {
        locale: 'ar_AR',
        title: 'سياسة الخصوصية - Atomic Clock',
        description:
            'سياسة الخصوصية الحديثة التي تضع خصوصيتك أولاً لتطبيق Atomic Clock لتتبع العادات وتخزين البيانات محلياً بالكامل.',
    },
};

export default function AtomicClockPrivacyPolicyAR() {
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
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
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
                                    الخصوصية
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Language Switcher */}
                        <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
                            <Link
                                href="/atomic-clock/privacy-policy"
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
                            href="/ar/atomic-clock/terms-and-conditions"
                            className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors hidden sm:block"
                        >
                            شروط الاستخدام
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
            <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
                {/* Hero Header */}
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold">
                        <Lock className="w-3.5 h-3.5" />
                        الخصوصية أولاً &bull; تخزين محلي 100% &bull; دون تتبع
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#FCEB92] to-[#BC13FE] pb-2">
                        سياسة الخصوصية
                    </h1>

                    <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
                        في{' '}
                        <span dir="ltr" className="text-white font-medium inline-block">
                            Atomic Clock
                        </span>
                        ، نؤمن بأن عاداتك شأنك الخاص وحدك. تقوم فلسفتنا على «العادات الذرية» و«التتبع القائم على الهوية»، وتُعد الخصوصية جزءاً أساسياً من الشخصية التي تسعى لبنائها.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs text-slate-400">
                        <span className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/10">
                            المعرّف:{' '}
                            <code dir="ltr" className="text-[#00F3FF] font-mono inline-block">
                                online.qamrosh.atomicclock
                            </code>
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/10">
                            آخر تحديث: 25 أبريل 2026
                        </span>
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-1.5 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            متوافق مع GDPR و CCPA و COPPA
                        </span>
                    </div>

                    {/* Language Switch Notice Banner */}
                    <div className="max-w-xl mx-auto p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                        <div className="flex items-center gap-2">
                            <Languages className="w-4 h-4 text-[#D4AF37]" />
                            <span>أنت تقرأ النسخة العربية الرسمية من سياسة الخصوصية.</span>
                        </div>
                        <Link
                            href="/atomic-clock/privacy-policy"
                            dir="ltr"
                            className="text-[#00F3FF] hover:text-white underline underline-offset-2 transition-colors font-medium"
                        >
                            View in English &rarr;
                        </Link>
                    </div>
                </div>

                {/* Document Body Sections */}
                <div className="space-y-6">
                    {/* Section 1 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 hover:border-[#D4AF37]/30 transition-all space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                                <Lock className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 1</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    الخصوصية أولاً: التخزين المحلي على الجهاز
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-3 ps-0 sm:ps-13">
                            <p>
                                <strong className="text-white">بياناتك تبقى معك:</strong> تُخزَّن جميع سجلات العادات، وتقدم الهوية، والجداول الشخصية محلياً على جهازك باستخدام قاعدة بيانات SQLite مشفّرة.
                            </p>
                            <p>
                                <strong className="text-white">دون الحاجة إلى حسابات:</strong> لا نطلب منك إنشاء حساب على خوادمنا. نحن لا نعرف اسمك ولا عاداتك ولا مستوى تقدمك.
                            </p>
                            <p>
                                <strong className="text-white">دون تتبع:</strong> لا نتتبع سلوكك داخل التطبيق لأغراض التسويق أو إنشاء ملفات تعريفية للمستخدمين.
                            </p>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 hover:border-[#D4AF37]/30 transition-all space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#00F3FF]/10 border border-[#00F3FF]/20 flex items-center justify-center text-[#00F3FF] flex-shrink-0">
                                <HardDrive className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 2</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    النسخ الاحتياطي للبيانات
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed ps-0 sm:ps-13">
                            <p>
                                نظراً لأننا لا نخزّن بياناتك على خوادمنا، فلن نتمكن من استعادتها في حال فقدان جهازك أو حذف التطبيق. أنت المسؤول عن إدارة النسخ الاحتياطي لبياناتك عبر ميزات تصدير قاعدة البيانات المدمجة في التطبيق أو النسخ الاحتياطي السحابي لنظام Android (مثل Google Drive).
                            </p>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 hover:border-[#D4AF37]/30 transition-all space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#BC13FE]/10 border border-[#BC13FE]/20 flex items-center justify-center text-[#BC13FE] flex-shrink-0">
                                <CreditCard className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 3</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    مزودو الخدمات من الأطراف الثالثة
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-3 ps-0 sm:ps-13">
                            <p>نعتمد على خدمات موثوقة من أطراف ثالثة لإدارة الميزات الاحترافية فقط:</p>
                            <ul className="list-disc ps-5 space-y-2 text-sm text-slate-300">
                                <li>
                                    <strong dir="ltr" className="text-white inline-block">
                                        RevenueCat:
                                    </strong>{' '}
                                    تُستخدم لإدارة الاشتراكات داخل التطبيق والتحقق من صلاحية الباقة الاحترافية.
                                </li>
                                <li>
                                    <strong dir="ltr" className="text-white inline-block">
                                        Google Play Store:
                                    </strong>{' '}
                                    تُعالج جميع المعاملات المالية بأمان عبر متجر Google Play (أو Apple App Store). نحن لا نطّلع أبداً على تفاصيل الدفع الخاصة بك ولا نخزّنها.
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 hover:border-[#D4AF37]/30 transition-all space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                                <Bell className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 4</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    أذونات النظام الشاملة واستخدام واجهات البرمجة
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-3 ps-0 sm:ps-13">
                            <p>
                                لتوفير منبّهات ومُحفّزات موثوقة لتكديس العادات دون الحاجة للاتصال بالإنترنت، يطلب تطبيق <strong dir="ltr" className="inline-block">Atomic Clock</strong> الأذونات الدقيقة التالية على جهاز Android الخاص بك:
                            </p>
                            <ul className="list-disc ps-5 space-y-3 text-sm text-slate-300">
                                <li>
                                    <strong dir="ltr" className="text-white font-mono text-xs inline-block">
                                        SCHEDULE_EXACT_ALARM &amp; USE_EXACT_ALARM
                                    </strong>
                                    : تُستخدم لجدولة تنبيهات عالية الدقة لتكديس العادات والروتين اليومي، مما يضمن انطلاق التذكيرات في وقتها المحدد بدقة وتجاوز إيقاف التطبيقات في وضع توفير الطاقة.
                                </li>
                                <li>
                                    <strong dir="ltr" className="text-white font-mono text-xs inline-block">
                                        RECEIVE_BOOT_COMPLETED
                                    </strong>
                                    : مطلوبة لإعادة تسجيل واستعادة منبهات عاداتك المحلية تلقائياً عند إعادة تشغيل جهازك، ويتم ذلك محلياً بالكامل دون أي اتصال بالشبكة.
                                </li>
                                <li>
                                    <strong dir="ltr" className="text-white font-mono text-xs inline-block">
                                        POST_NOTIFICATIONS (Android 13+ / API 33)
                                    </strong>
                                    : تتيح للتطبيق عرض إشعارات العادات في شريط الإشعارات بجهازك. لن تظهر التذكيرات في حال رفض هذا الإذن.
                                </li>
                                <li>
                                    <strong dir="ltr" className="text-white font-mono text-xs inline-block">
                                        VIBRATE / HAPTICS
                                    </strong>
                                    : تُستخدم لتشغيل نبضات الاهتزاز اللمسي لمكافأة إتمام العادات ومحاكاة استجابة المنبّه اللمسية.
                                </li>
                            </ul>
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
                                    أمان قاعدة بيانات SQLite ومسار التخزين المحلي
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-3 ps-0 sm:ps-13">
                            <p>
                                تتم جميع عمليات قاعدة البيانات دون اتصال بالإنترنت، حيث يخزّن التطبيق الإدخالات في قاعدة بيانات علائقية محلية معزولة من نوع SQLite محفوظة حصرياً ضمن المجلد الخاص للتطبيق على جهازك:
                            </p>
                            <code
                                dir="ltr"
                                className="block bg-white/[0.03] px-4 py-3.5 rounded-2xl border border-white/5 text-xs text-slate-400 font-mono overflow-x-auto text-left"
                            >
                                /data/data/online.qamrosh.atomicclock/databases/atomic_clock.db
                            </code>
                            <p>
                                يتمتع هذا المسار بحماية وعزل عاليين من قِبل نظام التشغيل Android، مما يمنع التطبيقات الأخرى من الوصول إلى سجلات روتينك أو تعديلها. كما لا توجد أي عمليات مزامنة شبكية في الخلفية مع أي خوادم خارجية.
                            </p>
                        </div>
                    </section>

                    {/* Section 6 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#120B20] via-[#05060E] to-[#161208] border border-[#D4AF37]/30 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                                <Globe className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-[#D4AF37]">القسم 6</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    الامتثال الدولي (GDPR و CCPA و COPPA)
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-4 ps-0 sm:ps-13">
                            <p>
                                <strong className="text-white">اللائحة العامة لحماية البيانات الأوروبية (GDPR):</strong> نظراً لتخزين 100% من بياناتك محلياً على جهازك، فإنك تمتلك السيادة المطلقة عليها، وتحتفظ بحقوق الوصول، ونقل البيانات، والمحو (الحق في النسيان). يمكنك حذف جميع سجلات قاعدة البيانات فوراً عبر اختيار «مسح البيانات» من إعدادات جهاز Android أو بإلغاء تثبيت التطبيق.
                            </p>
                            <p>
                                <strong className="text-white">قانون خصوصية المستهلك في كاليفورنيا (CCPA):</strong> نحن لا نجمع أي معلومات تعريف شخصية (PII). وبناءً على ذلك، لا نبيع ولا نؤجّر ولا نوزّع بيانات المستهلكين مطلقاً لأننا لا نجمعها أصلاً.
                            </p>
                            <p>
                                <strong className="text-white">الامتثال لقانون حماية خصوصية الأطفال على الإنترنت (COPPA):</strong> يلتزم تطبيق Atomic Clock بالكامل بقانون COPPA. لا يستهدف التطبيق ولا يجمع ولا يعالج أي بيانات شخصية لأفراد تقل أعمارهم عن 13 عاماً. وإذا كنت ولي أمر وتعتقد أن طفلك قد أنشأ سجلات محلية، يرجى العلم بأن مسح مساحة تخزين التطبيق يحذف جميع الإدخالات المحلية فوراً.
                            </p>
                        </div>
                    </section>

                    {/* Section 7 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 hover:border-[#D4AF37]/30 transition-all space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#00F3FF]/10 border border-[#00F3FF]/20 flex items-center justify-center text-[#00F3FF] flex-shrink-0">
                                <RefreshCw className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 7</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    التعديلات على هذه السياسة
                                </h2>
                            </div>
                        </div>
                        <div className="text-slate-300 text-sm sm:text-base leading-relaxed ps-0 sm:ps-13">
                            <p>
                                قد نقوم بتحديث سياسة الخصوصية هذه بشكل دوري لتعكس ميزات جديدة تعمل دون إنترنت أو تحديثات على أذونات نظام التشغيل. ستُنشر أي تعديلات مباشرة على هذا الرابط، وسيتم تحديث تاريخ «آخر تحديث» في أعلى الصفحة وفقاً لذلك.
                            </p>
                        </div>
                    </section>

                    {/* Section 8 */}
                    <section className="p-6 sm:p-8 rounded-2xl bg-white/[0.015] border border-white/10 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#BC13FE]/10 border border-[#BC13FE]/20 flex items-center justify-center text-[#BC13FE] flex-shrink-0">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-slate-500">القسم 8</span>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">
                                    التواصل ومسؤول حماية البيانات
                                </h2>
                            </div>
                        </div>
                        <div className="ps-0 sm:ps-13 space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                            <p>
                                إذا كانت لديك أي أسئلة تقنية، أو استفسارات حول آليات التخزين المحلي دون إنترنت، أو كنت بحاجة إلى توضيح بشأن هيكلية الأذونات، يرجى التواصل مع المطور الرئيسي عبر البريد الإلكتروني:
                            </p>
                            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-white font-mono text-sm">
                                <Mail className="w-4 h-4 text-[#BC13FE]" />
                                <a
                                    href="mailto:qamrosh.dev@gmail.com"
                                    dir="ltr"
                                    className="text-[#BC13FE] hover:underline font-bold"
                                >
                                    qamrosh.dev@gmail.com
                                </a>
                            </div>
                        </div>
                    </section>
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
                        <Link href="/ar/atomic-clock/terms-and-conditions" className="hover:text-white transition-colors">
                            شروط الاستخدام
                        </Link>
                        <span className="text-white/20">&bull;</span>
                        <Link href="/atomic-clock/privacy-policy" className="hover:text-[#00F3FF] transition-colors">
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
