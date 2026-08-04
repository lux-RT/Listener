"use client";

import { useState, type FormEvent } from "react";
import type { VisitorMessage } from "@/lib/data";

type MessageResponse = { data: VisitorMessage; demo: boolean };

export function MessageForm({ initialMessages, demo: initialDemo }: { initialMessages: VisitorMessage[]; demo: boolean }) {
  const [messages, setMessages] = useState(initialMessages);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [demo, setDemo] = useState(initialDemo);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!content.trim()) return;
    setSubmitting(true);
    setStatus("");
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, content }),
      });
      const result = await response.json() as MessageResponse | { error: { message: string } };
      if (!response.ok || !("data" in result)) throw new Error("error" in result ? result.error.message : "留言没有保存成功。");
      setMessages((current) => [result.data, ...current].slice(0, 24));
      setContent("");
      setDemo(result.demo);
      setStatus(result.demo ? "已放入预览中的时间胶囊，不会永久保存。" : "这一刻已经被好好收下。 ");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "留言没有保存成功，请稍后再试。");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="message-heading" className="message-section">
      <div className="message-compose glass-card">
        <div className="message-heading-row">
          <div>
            <p className="section-index">02 / LEAVE A TRACE</p>
            <h2 id="message-heading">把一句话，<br />留给未来。</h2>
          </div>
          {demo ? <span className="demo-badge">预览模式 · DEMO</span> : null}
        </div>
        <form onSubmit={submit}>
          <label htmlFor="message-name">你的称呼（可选）</label>
          <input id="message-name" maxLength={40} onChange={(event) => setName(event.target.value)} placeholder="一位路过的人" value={name} />
          <label htmlFor="message-content">留下此刻</label>
          <textarea id="message-content" maxLength={500} onChange={(event) => setContent(event.target.value)} placeholder="此刻，你听见了什么？" required rows={4} value={content} />
          <div className="form-footer">
            <span>{content.length} / 500</span>
            <button disabled={submitting || !content.trim()} type="submit">{submitting ? "正在封存…" : "封存这一刻"}</button>
          </div>
          <p aria-live="polite" className="form-status">{status}</p>
        </form>
      </div>

      <div aria-label="访客留下的时刻" className="message-list">
        {messages.map((message) => (
          <article className="message-item" key={message.id}>
            <p>{message.content}</p>
            <footer>
              <span>{message.name || "匿名听众"}</span>
              <time dateTime={message.createdAt}>{new Intl.DateTimeFormat("zh-CN", { month: "2-digit", day: "2-digit" }).format(new Date(message.createdAt))}</time>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
