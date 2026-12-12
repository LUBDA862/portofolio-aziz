import SectionTitle from "./SectionTittle";

function SocialLink({ label, handle, url, icon: Icon, color }) {
    const isExternal = url?.startsWith("https");
    return (
        <a
            href={url}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noreferrer" : undefined}
            className={`group flex flex-col items-center gap-3 rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${color}`}
        >
            {Icon && <Icon className="size-8 text-slate-400 transition group-hover:text-current" />}
            <span className="font-semibold text-slate-900">{label}</span>
            <span className="break-all text-xs text-muted">{handle}</span>
        </a>
    );
}

export default function Contact({ contacts = [] }) {
    return (
        <section id="contact" className="bg-slate-50 py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <SectionTitle
                    eyebrow="Contact"
                    title="Let's Work Together"
                    subtitle="Reach out through any of these channels"
                />
                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {contacts.map((contact) => (
                        <SocialLink key={contact.label} {...contact} />
                    ))}
                </div>
            </div>
        </section>
    );
}