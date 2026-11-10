import type { ReactNode } from "react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { enquirySources } from "@/lib/enquiry-schema";
import { ShortEnquiryForm } from "./EnquiryForms";

export function EnquiryDialog({
  trigger,
  title,
  subject,
  source,
}: {
  trigger: ReactNode;
  title: string;
  subject: string;
  source: (typeof enquirySources)[number];
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-3xl bg-paper sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-medium text-primary">{title}</DialogTitle>
          <DialogDescription>We'll reply with availability, ideas and how it fits into your journey.</DialogDescription>
        </DialogHeader>
        <ShortEnquiryForm
          source={source}
          packageName={subject}
          whatsappMessage={`Hello Hector Voyages! I'd like to ask about: ${subject}.`}
        />
      </DialogContent>
    </Dialog>
  );
}
