export default function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < fullStars;
        const half = !filled && hasHalf && i === fullStars;
        return (
          <span
            key={i}
            className="text-sm relative"
            style={{
              color: filled ? "#ffbb00" : "rgba(255,187,0,0.15)",
              textShadow: filled ? "0 0 6px rgba(255,187,0,0.9)" : "none",
            }}
          >
            {half ? (
              <span className="relative inline-block">
                <span style={{ color: "rgba(255,187,0,0.15)" }}>★</span>
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    width: "50%",
                    color: "#ffbb00",
                    textShadow: "0 0 6px rgba(255,187,0,0.9)",
                  }}
                >
                  ★
                </span>
              </span>
            ) : (
              "★"
            )}
          </span>
        );
      })}
      <span
        className="font-retro text-base ml-1"
        style={{ color: "rgba(0,224,255,0.6)" }}
      >
        {rating.toFixed(1)}
      </span>
    </div>
  );
}
