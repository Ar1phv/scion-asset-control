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
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-3xl pb-7 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
