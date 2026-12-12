import { useState } from "react";

export default function LikeButton({ initialCount = 0 }) {
    const [liked, setLiked] = useState(false);
    const count = liked ? initialCount + 1 : initialCount;

    return (
        <button
            type="button"
            onClick={() => setLiked(!liked)}
            aria-pressed={liked}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                liked
                    ? "border-orange-400/50 bg-orange-500/20 text-orange-300"
                    : "border-white/10 bg-[#0A1222] text-slate-300 hover:border-orange-400/40 hover:text-orange-300"
            }`}
        >
            <span aria-hidden="true">{liked ? "♥" : "♡"}</span>
            <span>{count}</span>
        </button>
    );
}