import SectionTitle from "./SectionTittle";

function CertificateItem({
    title,
    tagline,
    description,
    issuer,
    year,
    image,
    driveLink,
    tags = [],
}) {
    const targetUrl = driveLink || image;

    return (
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#0F1E36]/15 bg-[#FFFDF9] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-md">
            {/* Gambar Sertifikat dari Google Drive */}
            <a
                href={targetUrl || "#certificates"}
                target={targetUrl ? "_blank" : undefined}
                rel={targetUrl ? "noreferrer" : undefined}
                className="relative aspect-16/10 w-full overflow-hidden border-b border-[#0F1E36]/10 bg-[#EAE2D3]"
            >
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center p-5 text-center text-sm font-semibold text-[#0B1528]">
                        {title}
                    </div>
                )}
            </a>

            {/* Judul Sertifikat, Tagline, Deskripsi Singkat, & Tautan */}
            <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                    <div className="flex items-center justify-between gap-2">
                        {tagline && (
                            <span className="inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-3 py-0.5 text-xs font-semibold text-orange-700">
                                {tagline}
                            </span>
                        )}
                        {year && (
                            <span className="text-xs font-medium text-[#475569]">
                                {year}
                            </span>
                        )}
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-[#0B1528] transition-colors group-hover:text-orange-700">
                        {title}
                    </h3>

                    {issuer && (
                        <p className="mt-0.5 text-xs font-medium text-[#475569]">
                            {issuer}
                        </p>
                    )}

                    {description && (
                        <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                            {description}
                        </p>
                    )}

                    {tags.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {tags.map((tag) => (
                                <li
                                    key={tag}
                                    className="rounded-lg border border-[#0F1E36]/15 bg-[#F5EFE4] px-2.5 py-1 text-xs font-medium text-[#0B1528]"
                                >
                                    {tag}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {targetUrl && (
                    <a
                        href={targetUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex w-fit items-center gap-1 text-sm font-semibold text-orange-700 transition-colors hover:text-orange-800"
                    >
                        Lihat Sertifikat <span aria-hidden="true">↗</span>
                    </a>
                )}
            </div>
        </article>
    );
}

export default function Certificates({ certificates = [] }) {
    return (
        <section
            id="certificates"
            className="scroll-mt-20 border-y border-[#0F1E36]/10 bg-[#F5EFE4] py-20 text-[#0B1528] sm:py-28"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <SectionTitle eyebrow="Skills" title="What Brought Me Here" />

                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {certificates.map((cert, index) => (
                        <CertificateItem
                            key={cert.id ?? cert.title ?? index}
                            {...cert}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}