import { Container } from "@/components/ui/Container";
import { getT } from "@/i18n/server";

// Short, direct answers near the top of the homepage. Each paragraph is sized
// to be quoted on its own by search, voice and AI answer engines.
export async function QuickAnswers() {
  const t = await getT();
  const answers = [
    {
      question: t("What Is Top Tier Technical Services?"),
      answer: t(
        "Top Tier Technical Services is a Dubai property maintenance company that maintains and repairs homes and businesses. One team covers AC, electrical, plumbing, painting, carpentry and general repairs for villas, apartments, offices and shops, as one-off jobs or on a regular schedule, with a written quotation before any work starts."
      ),
    },
    {
      question: t("How Do I Book a Service?"),
      answer: t(
        "Send us a message on WhatsApp, call us or fill in the quote form with your area, the type of property and a photo of the problem. We confirm the scope and price before work starts, then agree a visit time that suits you."
      ),
    },
  ];
  return (
    <section className="bg-surface py-14 sm:py-16">
      <Container className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
        {answers.map((item) => (
          <div key={item.question} className="flex flex-col gap-3 rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
            <h2 data-speakable className="text-xl font-extrabold tracking-tight text-ink-900">
              {item.question}
            </h2>
            <p data-speakable className="text-base leading-relaxed text-ink-600">
              {item.answer}
            </p>
          </div>
        ))}
      </Container>
    </section>
  );
}
