import LikeButton from "./LikeButton";

export default function ProjectCard({ project }) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F1A2E] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/40 hover:shadow-lg hover:shadow-black/30">
            {/* Bagian Atas: Gambar Proyek atau Panel Gelap Beraksen */}
            <div className="relative aspect-16/10 w-full overflow-hidden bg-[#0A1222] border-b border-white/10">
                {project.image ? (
                    <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div
                        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${
                            project.gradient || "from-[#111E36] via-[#0D172A] to-orange-950/60"
                        } p-6 text-center`}
                    >
                        <span className="rounded-full border border-orange-400/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-orange-300">
                            {project.category}
                        </span>
                        <div className="mt-3 h-1 w-10 rounded-full bg-orange-400/70 transition-all duration-300 group-hover:w-16 group-hover:bg-orange-400" />
                    </div>
                )}
            </div>

            {/* Bagian Isi Kartu */}
            <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                    <span className="inline-block rounded-full border border-orange-400/25 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-300">
                        {project.category}
                    </span>

                    <h3 className="mt-3 text-lg font-bold text-white transition-colors group-hover:text-orange-300">
                        {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                        {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                        {(project.tags || []).map((tag, index) => (
                            <span
                                key={index}
                                className="rounded-md border border-white/10 bg-[#09101D] px-2.5 py-1 text-xs font-medium text-slate-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Bagian Bawah: View Details & LikeButton */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <a
                        href={project.link || "#projects"}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-slate-200 transition-colors hover:text-orange-300"
                    >
                        View details <span aria-hidden="true">→</span>
                    </a>

                    <LikeButton initialCount={project.likes} />
                </div>
            </div>
        </article>
    );
}