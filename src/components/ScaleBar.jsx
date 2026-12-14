const segments = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const marks = [0, 3, 6, 9, 12];

export default function ScaleBar() {
  return (
    <div aria-hidden="true" className="mt-16 font-display text-xs">
      <p className="mb-2 text-marker dark:text-marker-light">SCALE 1:1</p>

      <div className="grid grid-cols-12 border-2 border-blueprint dark:border-paper">
        {segments.map((segment) => (
          <span
            key={segment}
            className={`h-2 ${
              segment % 2 === 0
                ? "bg-paper dark:bg-blueprint-deep"
                : "bg-blueprint dark:bg-paper"
            }`}
          />
        ))}
      </div>

      <div className="mt-2 flex justify-between">
        {marks.map((mark) => (
          <span key={mark}>{mark}</span>
        ))}
      </div>
    </div>
  );
}