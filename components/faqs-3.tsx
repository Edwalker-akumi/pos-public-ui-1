"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import Link from "next/link";

type FAQItem = {
  id: string;
  icon: IconName;
  question: string;
  answer: string;
};

export default function FAQsThree() {
  const faqItems: FAQItem[] = [
    {
      id: "item-1",
      icon: "credit-card",
      question: "What payment methods does the POS system accept?",
      answer:
        "Our POS system accepts all major credit and debit cards (Visa, MasterCard, American Express, Discover), contactless payments (Apple Pay, Google Pay, Samsung Pay), chip cards, magnetic stripe cards, and cash transactions. We also support gift cards and store credit.",
    },
    {
      id: "item-2",
      icon: "package",
      question: "How does inventory management work?",
      answer:
        "The POS system automatically tracks inventory levels in real-time as sales are processed. You can set low-stock alerts, manage product variants, track serial numbers, and generate inventory reports. Bulk import/export features allow easy product catalog management.",
    },
    {
      id: "item-3",
      icon: "globe",
      question: "Can I use the POS system offline?",
      answer:
        "Yes, our POS system works offline and will automatically sync transactions when internet connection is restored. You can continue processing sales, managing inventory, and accessing customer information even without an internet connection.",
    },
    {
      id: "item-4",
      icon: "clock",
      question: "How do I process returns and refunds?",
      answer:
        "Returns and refunds can be processed directly through the POS system by scanning the original receipt or looking up the transaction. You can issue full or partial refunds, store credit, or exchanges. All return transactions are automatically tracked for reporting purposes.",
    },
    {
      id: "item-5",
      icon: "truck",
      question: "What hardware is compatible with the POS system?",
      answer:
        "Our POS system is compatible with tablets, smartphones, computers, receipt printers, barcode scanners, cash drawers, card readers, and customer displays. We support both iOS and Android devices, as well as Windows and Mac computers.",
    },
  ];

  return (
    <section className="bg-muted dark:bg-background py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:gap-16">
          <div className="md:w-1/3">
            <div className="sticky top-20">
              <h2 className="mt-4 text-3xl font-bold">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground mt-4">
                We're here to help! Ask any questions you may have about our POS
                system, features, or technical support. Our team is available to
                assist you 24/7, so feel free to reach out anytime.{" "}
                <Link
                  href="#"
                  className="text-primary font-medium hover:underline"
                >
                  Contact us
                </Link>
              </p>
            </div>
          </div>
          <div className="md:w-2/3">
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqItems.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="bg-background shadow-xs rounded-lg border px-4 last:border-b"
                >
                  <AccordionTrigger className="cursor-pointer items-center py-5 hover:no-underline">
                    <div className="flex items-center gap-3">
                      <div className="flex size-6">
                        <DynamicIcon
                          name={item.icon}
                          className="m-auto size-4"
                        />
                      </div>
                      <span className="text-base">{item.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5">
                    <div className="px-9">
                      <p className="text-base">{item.answer}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
