import type { SoundTrack } from "@/lib/content";

type SoundCardProps = {
  track: SoundTrack;
  active: boolean;
  error: boolean;
  onToggle: () => void;
};

export function SoundCard({ track, active, error, onToggle }: SoundCardProps) {
  return (
    <article className={`sound-card glass-card ${active ? "is-playing" : ""}`}>
      <div className="sound-card-top">
        <span>{track.english}</span>
        <span>{track.duration}</span>
      </div>
      <div aria-hidden="true" className="sound-visual">
        <i /><i /><i />
      </div>
      <div className="sound-card-bottom">
        <div>
          <h2>{track.title}</h2>
          <p>{track.place}</p>
        </div>
        <button aria-label={`${active ? "暂停" : "播放"} ${track.title}`} aria-pressed={active} onClick={onToggle} type="button">
          <span aria-hidden="true">{active ? "Ⅱ" : "▶"}</span>
        </button>
      </div>
      {error ? <p className="sound-error" role="status">声音暂时未能抵达，请稍后再试。</p> : null}
      <a className="sound-credit" href={track.creditUrl} rel="noreferrer" target="_blank">音源 / Wikimedia Commons ↗</a>
    </article>
  );
}
