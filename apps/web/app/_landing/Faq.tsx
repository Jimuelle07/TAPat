const PAGE_WIDTH = "mx-auto w-full max-w-[1440px] px-[clamp(20px,5vw,72px)]";

export type FaqItem = { question: string; answer: string };

/** Native disclosure rows: no client JS, keyboard-operable, and the answers stay in the HTML for crawlers. */
export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <section id="faq" className="ctr">
      <div className={`${PAGE_WIDTH} grid gap-12 py-20 lg:grid-cols-12 lg:py-36`}>
        <h2 className="ctr-h font-serif-soft lg:col-span-4">Questions, answered.</h2>
        <ul className="border-b border-forest/15 lg:col-span-8">
          {items.map((item) => (
            <li key={item.question} className="border-t border-forest/15">
              <details className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[20px] leading-snug font-medium">{item.question}</h3>
                  <span aria-hidden="true" className="font-mono text-[20px] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-[68ch] pb-6 text-[17px] leading-[1.55] text-[#5c6b65]">{item.answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
