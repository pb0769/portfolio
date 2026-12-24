// Drop hero.jpg and profile.jpg into src/portraits. A single photo can serve both frames.
const photos = import.meta.glob<string>(
  "./portraits/*.{jpg,jpeg,png,webp,avif}",
  { eager: true, import: "default" },
);
export function Portrait({ slot }: { slot: "hero" | "profile" }) {
  const src =
    Object.entries(photos).find(([name]) =>
      name.startsWith("./portraits/" + slot + "."),
    )?.[1] ?? Object.values(photos)[0];
  if (!src)
    return (
      <div
        className="portrait-placeholder"
        aria-label="Portrait placeholder"
        role="img"
      >
        <span className="display">PB</span>
        <small className="mono">Photo pending</small>
      </div>
    );
  return (
    <img
      className="portrait"
      src={src}
      alt="Parth Bansal"
      loading={slot === "hero" ? "eager" : "lazy"}
    />
  );
}
