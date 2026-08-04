type SoundMarkProps = {
  active?: boolean;
  compact?: boolean;
};

export function SoundMark({ active = false, compact = false }: SoundMarkProps) {
  return (
    <div
      aria-label="Listener 动态声波"
      className={`sound-mark ${active ? "is-active" : ""} ${compact ? "is-compact" : ""}`}
      role="img"
    >
      {[0.42, 0.72, 1, 0.62, 0.88, 0.54, 0.34].map((scale, index) => (
        <span
          key={`${scale}-${index}`}
          style={{
            "--bar-scale": scale,
            "--bar-delay": `${index * -0.13}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
