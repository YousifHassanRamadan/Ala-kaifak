import { QuoteForm } from "./QuoteForm";
import { QuoteInfo } from "./QuoteInfo";

export function QuoteSection() {
  return (
    <section
      id="quote"
      className="quote-overlap relative z-20 bg-background px-4 pb-12 pt-0 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl">
        <div
          className="
            overflow-hidden
            rounded-[28px]
            border
            border-border
            bg-muted/40
            shadow-[0_20px_60px_rgba(16,38,75,0.10)]
          "
        >
          <div className="quote-card-content">
            <QuoteInfo />
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
