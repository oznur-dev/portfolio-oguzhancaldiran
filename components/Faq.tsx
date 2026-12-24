import { ChevronDown } from "lucide-react";
import { FAQ } from "@/lib/seo";

export function Faq() {
  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          <span className="gradient-text">Sık Sorulan Sorular</span>
        </h2>
        <div className="space-y-4">
          {FAQ.map(({ question, answer }) => (
            <details
              key={question}
              className="group glass border border-white/10 rounded-xl p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-white">{question}</h3>
                <ChevronDown
                  size={20}
                  className="shrink-0 text-indigo-400 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-4 text-gray-300 leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
