import { MessageSquareHeart, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { REVIEWS, type Review as ReviewItem } from "@/data/content";
import { whatsappLink } from "@/lib/site";

function Stars({ rating, size = 18 }: { rating: number; size?: number }) {
  const rounded = Math.round(rating);
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          aria-hidden
          className={i <= rounded ? "fill-secondary text-secondary" : "text-outline-variant"}
        />
      ))}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <figure className="flex h-full flex-col gap-5 rounded-2xl bg-surface-container-lowest p-6 shadow-sm transition-shadow duration-300 hover:shadow-md md:p-8">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
          <Quote size={20} aria-hidden />
        </div>
        <span className="rounded-full bg-secondary-fixed px-3 py-1 text-right font-label text-label-sm text-on-secondary-fixed">
          {review.trip}
        </span>
      </div>

      <div className="flex-1 space-y-3">
        <Stars rating={review.rating} />
        <blockquote className="text-body-md leading-relaxed text-on-surface">
          <p>&ldquo;{review.text}&rdquo;</p>
        </blockquote>
      </div>

      <figcaption className="flex items-center gap-3 border-t border-surface-container pt-5">
        <span
          aria-hidden
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-container font-label text-label-md text-on-primary"
        >
          {initials(review.name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-label text-label-lg text-on-surface">{review.name}</span>
          <span className="block truncate text-body-sm text-on-surface-variant">{review.origin}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Review() {
  if (REVIEWS.length === 0) return null;

  const average = REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length;
  const averageLabel = average.toFixed(1);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="scroll-mt-16 bg-surface-container-low py-16 md:scroll-mt-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
        <SectionHeading
          id="reviews-title"
          eyebrow="Guest Reviews"
          title="What Our Travellers Say"
          description="Hear from guests who explored Ghana with us — from airport arrivals and day trips to multi-stop tours and group charters."
        />

        <Reveal className="mt-8 flex justify-center" y={16} amount={0.5}>
          <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full bg-surface-container-lowest px-5 py-2.5 shadow-sm">
            <span className="font-display text-headline-sm text-on-surface">{averageLabel}</span>
            <Stars rating={average} size={16} />
            <span className="text-body-sm text-on-surface-variant">
              from {REVIEWS.length} guest {REVIEWS.length === 1 ? "review" : "reviews"}
            </span>
          </div>
        </Reveal>

        {/* Swipeable row on phones, grid from md up */}
        <Stagger
          as="ul"
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 lg:gap-8 [&::-webkit-scrollbar]:hidden"
          amount={0.1}
        >
          {REVIEWS.map((review) => (
            <StaggerItem
              as="li"
              key={review.id}
              className="w-[85%] max-w-sm shrink-0 snap-start sm:w-80 md:w-auto md:max-w-none"
              y={20}
            >
              <ReviewCard review={review} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-12 flex flex-col items-center gap-4 text-center md:mt-16" y={16}>
          <p className="text-on-surface-variant">Travelled with us recently? We&apos;d love to hear about your trip.</p>
          <Button
            href={whatsappLink("Hello Lexford Kruz Transport & Tours, I'd like to share a review of my trip.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="soft"
            icon={<MessageSquareHeart size={20} aria-hidden />}
          >
            Share Your Experience
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
