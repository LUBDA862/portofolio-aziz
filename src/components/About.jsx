import SectionTitle from "./SectionTittle";

function StatCard({ value, label }) {
    return (
        <div className="rounded-2xl border border-white/10 bg-navy-card p-3 text-center sm:p-5">
            <p className="text-2xl font-extrabold text-brand sm:text-3xl">{value}</p>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">{label}</p>
        </div>
    );
}

function FocusItem({ number, title, description }) {
    return (
        <li className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/15 text-sm font-bold text-brand">
                {String(number).padStart(2, "0")}
            </span>
            <div>
                <h4 className="font-semibold text-white">{title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">{description}</p>
            </div>
        </li>
    );
}

export default function About({ profile }) {
    return (
        <section id="about" className="bg-navy pt-12 pb-20 text-white sm:pt-16 sm:pb-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <SectionTitle eyebrow="About Me" title="Trust Your Instincts" />

                <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
                    {/* Kolom Kiri: Deskripsi About */}
                    <div className="space-y-4 text-justify text-lg leading-relaxed text-slate-300">
                        {profile.about.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>

                    {/* Kolom Kanan: Stats, What I Do, dan Domains */}
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                            {profile.stats.map((stat, index) => (
                                <StatCard key={index} value={stat.value} label={stat.label} />
                            ))}
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-navy-card p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-white">What I Do</h3>
                            <ul className="mt-5 space-y-5">
                                {profile.focusArea.map((area, index) => (
                                    <FocusItem
                                        key={index}
                                        number={index + 1}
                                        title={area.title}
                                        description={area.description}
                                    />
                                ))}
                            </ul>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-navy-card p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-white">Domains</h3>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {profile.domain.map((domain, index) => (
                                    <li
                                        key={index}
                                        className="rounded-full bg-brand/15 px-3 py-1.5 text-sm font-medium text-brand"
                                    >
                                        {domain}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}