export const navigation = [
  { href: "/", label: "此刻", english: "Now" },
  { href: "/about", label: "关于", english: "About" },
  { href: "/sound", label: "声音", english: "Sound" },
  { href: "/moment", label: "时刻", english: "Moment" },
] as const;

export const homeCopy = {
  eyebrow: "A QUIET DIGITAL SPACE",
  title: "聆听此刻",
  description: "在声音抵达语言之前，停留一会儿。",
};

export const listenerPrinciples = [
  { index: "01", title: "先感受，再命名", text: "让细微的变化先经过身体，不急着给它答案。" },
  { index: "02", title: "为沉默留出位置", text: "沉默并不是空白，它常常保存着最真实的部分。" },
  { index: "03", title: "收集未经修饰的时刻", text: "风经过窗缝、夜车停站、陌生人的一句轻声道谢。" },
] as const;

export const soundTracks = [
  {
    id: "rain",
    title: "雨落玻璃",
    english: "RAIN ON GLASS",
    place: "东京 · 凌晨 02:17",
    duration: "00:10",
    source: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Rain.ogg",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Rain.ogg",
  },
  {
    id: "forest",
    title: "林间呼吸",
    english: "FOREST BREATH",
    place: "林地 · 清晨 05:42",
    duration: "02:03",
    source: "https://commons.wikimedia.org/wiki/Special:Redirect/file/20090610_0_ambience.ogg",
    creditUrl: "https://commons.wikimedia.org/wiki/File:20090610_0_ambience.ogg",
  },
  {
    id: "ocean",
    title: "岸边低语",
    english: "SHORELINE",
    place: "安大略湖 · 黄昏",
    duration: "04:47",
    source: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Waves.ogg",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Waves.ogg",
  },
  {
    id: "night",
    title: "夜色未眠",
    english: "NIGHT SONG",
    place: "远处 · 深夜 23:58",
    duration: "02:19",
    source: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Nachtigall.ogg",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nachtigall.ogg",
  },
] as const;

export type SoundTrack = (typeof soundTracks)[number] | {
  id: string;
  title: string;
  english: string;
  place: string;
  duration: string;
  source: string;
  creditUrl: string;
};
