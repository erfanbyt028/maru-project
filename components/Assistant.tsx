"use client";

import { useEffect, useId, useRef, useState } from "react";

type ChatMessage = { id: string; role: "user" | "assistant"; text: string };

const starter =
  "سلام. سؤال‌تان را بنویسید. فقط از اطلاعات ثبت‌شده همین سایت جواب می‌دهم و چیزی را حدس نمی‌زنم.";

export function Assistant() {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>(["شماره تماس", "فهرست محصولات", "سبد خرید"]);
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: "start", role: "assistant", text: starter }]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, pending, open]);

  async function ask(text: string) {
    const question = text.trim();
    if (!question || pending) return;
    setError("");
    setInput("");
    setMessages((current) => [...current, { id: `u-${Date.now()}`, role: "user", text: question }]);
    setPending(true);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });
      const data = (await response.json()) as { ok?: boolean; answer?: string; suggestions?: string[]; message?: string };
      if (!response.ok || !data.ok || !data.answer) {
        setError(data.message || "پاسخ آماده نشد. دوباره تلاش کنید.");
        return;
      }
      setMessages((current) => [...current, { id: `a-${Date.now()}`, role: "assistant", text: data.answer! }]);
      if (data.suggestions?.length) setSuggestions(data.suggestions);
    } catch {
      setError("ارتباط برقرار نشد. اتصال را بررسی کنید و دوباره بپرسید.");
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className="fixed bottom-24 left-4 z-[60] md:bottom-6 md:left-6">
      {open ? (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="reveal mb-3 flex h-[min(32rem,70dvh)] w-[min(22rem,calc(100vw-2rem))] flex-col border border-stone/40 bg-ivory shadow-lift dark:border-white/10 dark:bg-[#14161b]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-stone/30 px-4 py-3 dark:border-white/10">
            <div>
              <p id={titleId} className="text-sm font-semibold text-navy dark:text-ivory">
                راهنمای مارو
              </p>
              <p className="text-xs text-muted dark:text-stone">بر اساس محتوای سایت</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center border border-stone/40 text-navy dark:border-white/15 dark:text-ivory"
            >
              <span className="sr-only">بستن راهنما</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((message) => (
              <p
                key={message.id}
                className={`max-w-[95%] px-3 py-2 text-sm leading-7 ${
                  message.role === "user"
                    ? "mr-auto bg-navy text-ivory dark:bg-ivory dark:text-navy"
                    : "bg-white text-charcoal dark:bg-[#101114] dark:text-ivory"
                }`}
              >
                {message.text}
              </p>
            ))}
            {pending ? <p className="text-sm text-muted dark:text-stone">در حال پیدا کردن پاسخ…</p> : null}
          </div>
          <div className="flex flex-wrap gap-2 px-4 pb-2">
            {suggestions.slice(0, 3).map((item) => (
              <button
                key={item}
                type="button"
                disabled={pending}
                onClick={() => ask(item)}
                className="border border-stone/40 px-2 py-1 text-xs text-navy disabled:opacity-50 dark:border-white/15 dark:text-ivory"
              >
                {item}
              </button>
            ))}
          </div>
          {error ? (
            <p role="alert" className="px-4 pb-2 text-xs leading-6 text-danger">
              {error}
            </p>
          ) : null}
          <form
            className="flex items-end gap-2 border-t border-stone/30 p-3 dark:border-white/10"
            onSubmit={(event) => {
              event.preventDefault();
              void ask(input);
            }}
          >
            <label className="sr-only" htmlFor="assistant-input">
              پرسش
            </label>
            <textarea
              ref={inputRef}
              id="assistant-input"
              value={input}
              rows={2}
              maxLength={500}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void ask(input);
                }
              }}
              placeholder="سؤال خود را بنویسید"
              className="min-h-12 flex-1 resize-none border border-stone/40 bg-white px-3 py-2 text-sm text-charcoal outline-none focus-visible:border-bronze dark:border-white/15 dark:bg-[#101114] dark:text-ivory"
            />
            <button
              type="submit"
              disabled={pending || input.trim().length < 2}
              className="h-12 bg-navy px-3 text-sm font-medium text-ivory disabled:opacity-50 dark:bg-ivory dark:text-navy"
            >
              ارسال
            </button>
          </form>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="grid h-12 place-items-center bg-navy px-4 text-sm font-medium text-ivory shadow-lift dark:bg-ivory dark:text-navy"
      >
        {open ? "بستن راهنما" : "راهنمای سایت"}
      </button>
    </div>
  );
}
