import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Faq } from "@/lib/scion";

export function FaqList({ items, idPrefix = "faq" }: { items: Faq[]; idPrefix?: string }) {
  return (
    <Accordion type="single" collapsible className="border-t border-hairline">
      {items.map((item, i) => (
        <AccordionItem key={item.q} value={`${idPrefix}-${i}`} className="border-hairline">
          <AccordionTrigger className="gap-6 py-6 text-base font-medium tracking-[-0.01em] hover:no-underline sm:text-lg">
            <span>{item.q}</span>
          </AccordionTrigger>
          <AccordionContent className="max-w-3xl pb-7 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {item.a}
            {item.tbc ? (
              <span className="label-mono mt-4 flex w-fit items-center gap-1.5 rounded-sm border border-dashed border-foreground/25 px-1.5 py-1 leading-none text-muted-foreground">
                Details to be confirmed
              </span>
            ) : null}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
