import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { InquiryForm } from "@/components/InquiryForm";
import { Products } from "@/components/Products";
import { Services } from "@/components/Services";
import { Updates } from "@/components/Updates";
import { getUpdates } from "@/lib/updates";

// Rebuilt at most every 5 minutes, and at once when the admin API changes something.
export const revalidate = 300;

export default async function Home() {
  const updates = await getUpdates();
  return (
    <>
      <Hero news={updates.filter((u) => u.ticker)} />
      <Services />
      <Products />
      <About />
      <Updates items={updates} />
      <InquiryForm />
      <Contact />
    </>
  );
}
