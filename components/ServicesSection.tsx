
"use client";

const services = [
  {
    id: 1,
    title: "مشاوره و طراحی سیستم‌های صنعتی",
    description:
      "مشاوره تخصصی در زمینه طراحی و نصب انواع سیستم‌های صنعتی و تأسیساتی.",
    icon: "⚙️",
  },
  {
    id: 2,
    title: "دیگ بخار و سیستم‌های روغن داغ",
    description:
      "ارائه خدمات مرتبط با انواع دیگ بخار، سیستم‌های حرارتی و روغن داغ.",
    icon: "♨️",
  },
  {
    id: 3,
    title: "سیستم‌های سرمایشی و چیلر",
    description:
      "خدمات فنی و تخصصی سیستم‌های سرمایشی و تجهیزات صنعتی.",
    icon: "❄️",
  },
  {
    id: 4,
    title: "ماشین‌آلات صنعتی و نساجی",
    description:
      "ارائه خدمات و پشتیبانی تجهیزات و ماشین‌آلات صنعتی و نساجی.",
    icon: "🏭",
  },
  {
    id: 5,
    title: "کمپرسورهای هوای فشرده",
    description:
      "خدمات مربوط به تجهیزات تولید و تأمین هوای فشرده صنعتی.",
    icon: "💨",
  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden py-20">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-50 to-white dark:from-[#0b1220] dark:to-[#101827]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-600 dark:text-amber-400">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            خدمات تخصصی ما
          </span>

          <h2 className="text-3xl font-bold text-navy dark:text-ivory sm:text-4xl">
            خدمات <span className="text-amber-500">صنعتی</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-500 dark:text-gray-400 sm:text-base">
            ارائه خدمات تخصصی، مشاوره و راهکارهای حرفه‌ای
            در زمینه تجهیزات و سیستم‌های صنعتی.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-amber-400 to-amber-600" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-3xl border border-gray-200/70 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-amber-500/40 hover:shadow-[0_20px_50px_rgba(212,160,50,0.12)] dark:border-white/10 dark:bg-white/[0.03]"
            >
              {/* Decorative Background */}
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-amber-500/5 transition-all duration-500 group-hover:scale-150 group-hover:bg-amber-500/10" />

              {/* Number */}
              <span className="absolute left-6 top-6 text-5xl font-black text-gray-100 transition-colors duration-500 group-hover:text-amber-500/10 dark:text-white/[0.04]">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Icon */}
              <div className="relative mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-amber-500/5 text-3xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-amber-500/15">
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="relative mb-4 text-xl font-bold text-navy transition-colors duration-300 group-hover:text-amber-600 dark:text-ivory dark:group-hover:text-amber-400">
                {service.title}
              </h3>

              <p className="relative text-sm leading-8 text-gray-500 dark:text-gray-400">
                {service.description}
              </p>

              {/* Bottom Accent */}
              <div className="mt-7 flex items-center justify-between">
                <div className="h-1 w-12 rounded-full bg-amber-500 transition-all duration-500 group-hover:w-24" />

                <span className="text-xs font-medium text-gray-400 transition-colors group-hover:text-amber-500">
                  خدمات تخصصی
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
