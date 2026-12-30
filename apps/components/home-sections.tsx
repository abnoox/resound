import Link from "next/link";
import { PillButton } from "@/components/pill-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

interface Action {
  label: string;
  href: string;
  external?: boolean;
}

interface HomeFaqProps {
  heading: string;
  note?: string;
  button?: Action;
  items: { question: string; answer: string }[];
  className?: string;
}

/** The landing page's closing FAQ: a sticky heading beside numbered, foldable answers. */
export function HomeFaq({ heading, note, button, items, className }: HomeFaqProps) {
  return (
    <section className={cn("w-full py-12 md:py-16", className)}>
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-3xl leading-[1.05] font-medium tracking-tight text-balance text-foreground md:text-4xl">
            {heading}
          </h2>
          {note && <p className="mt-4 max-w-md text-base text-muted-foreground">{note}</p>}
          {button && (
            <PillButton size="sm" tone="outline" asChild label={button.label} className="mt-6">
              {button.external ? (
                <a href={button.href} target="_blank" rel="noopener noreferrer" />
              ) : (
                <Link href={button.href} />
              )}
            </PillButton>
          )}
        </div>

        <Accordion type="single" collapsible className="w-full">
          {items.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`faq-${index}`}
              className="group/faq border-t-0 border-b"
            >
              <AccordionTrigger className="cursor-pointer gap-6 py-5 text-left hover:no-underline [&>svg]:mt-1 [&>svg]:size-4">
                <span className="flex flex-1 items-baseline gap-4 md:gap-6">
                  <span className="text-base font-medium tabular-nums text-muted-foreground transition-colors group-hover/faq:text-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-snug font-medium text-foreground md:text-lg">
                    {item.question}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 pl-9 md:pl-12">
                <p className="max-w-2xl text-sm text-muted-foreground md:text-base">{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
