import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { staticMeta } from "@/lib/seo";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import PerfumeCard from "@/components/PerfumeCard";
import type { Perfume } from "@/data/perfumes";
import type { ScentFamily } from "@/lib/perfume-images";
import { matchScents, type Occasion, type Strength } from "@/lib/scent-match";
import { cn } from "@/lib/utils";

type Answers = { gender?: "men" | "women"; families?: ScentFamily[]; occasion?: Occasion; strength?: Strength };

const steps = [
  {
    key: "gender",
    question: "Who is it for?",
    options: [
      { label: "For him", value: "men" },
      { label: "For her", value: "women" },
    ],
  },
  {
    key: "families",
    question: "Which of these would you wear?",
    options: [
      { label: "Fresh and citrus", hint: "lemon, bergamot, clean musk", value: "citrus,fresh,aquatic" },
      { label: "Warm and sweet", hint: "vanilla, coffee, praline", value: "gourmand,spiced" },
      { label: "Woody and smoky", hint: "oud, cedar, leather, tobacco", value: "woody,spiced" },
      { label: "Flowers", hint: "rose, jasmine, orange blossom", value: "floral,gourmand" },
    ],
  },
  {
    key: "occasion",
    question: "Where will you wear it most?",
    options: [
      { label: "Every day", value: "everyday" },
      { label: "At work", value: "office" },
      { label: "On a date", value: "date" },
      { label: "Events and evenings out", value: "special" },
    ],
  },
  {
    key: "strength",
    question: "How should it come across?",
    options: [
      { label: "Close to the skin", value: "soft" },
      { label: "Noticed when I walk in", value: "noticed" },
    ],
  },
] as const;

const QuizPage = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [results, setResults] = useState<Perfume[] | null>(null);

  const choose = (value: string) => {
    const key = steps[step].key;
    const next: Answers = { ...answers, [key]: key === "families" ? (value.split(",") as ScentFamily[]) : value };
    setAnswers(next);
    if (step < steps.length - 1) setStep(step + 1);
    else
      setResults(
        matchScents({ gender: next.gender!, families: next.families!, occasion: next.occasion!, strength: next.strength! }),
      );
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setResults(null);
  };

  const current = steps[step];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Seo meta={staticMeta("/quiz")} />
      <main className="mx-auto max-w-[1100px] px-5 pb-28 pt-32 md:px-10 md:pt-40">
        <h1 className="type-display text-foreground">
          The quick <span className="type-accent gold-text">scent quiz</span>
        </h1>
        <p className="mt-4 max-w-md text-muted-foreground">Four questions, three matches from the oils we actually stock.</p>

        {!results ? (
          <section className="mt-14" aria-live="polite">
            <div className="mb-8 flex items-center gap-3">
              {steps.map((s, i) => (
                <span key={s.key} className={cn("h-px flex-1 transition-colors duration-300", i <= step ? "bg-primary" : "bg-border")} />
              ))}
            </div>
            <p className="type-label text-muted-foreground">Question {step + 1} of {steps.length}</p>
            <h2 key={current.question} className="mt-3 font-display text-4xl text-foreground md:text-5xl">{current.question}</h2>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {current.options.map((o) => (
                <button
                  key={o.value}
                  onClick={() => choose(o.value)}
                  className="group flex min-h-[5.5rem] flex-col justify-center border border-border bg-card px-6 py-5 text-left transition-[border-color,transform] duration-200 hover:border-primary active:scale-[0.99]"
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                >
                  <span className="font-display text-2xl text-foreground transition-colors group-hover:text-gold-light">{o.label}</span>
                  {"hint" in o && <span className="mt-1 text-sm text-muted-foreground">{o.hint}</span>}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button onClick={() => setStep(step - 1)} className="mt-8 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                Back
              </button>
            )}
          </section>
        ) : (
          <section className="mt-14">
            <h2 className="font-display text-4xl text-foreground">Your three matches</h2>
            {results.length === 0 ? (
              <p className="mt-6 text-muted-foreground">We couldn't find a close match. Try the full stylist, which asks a little more.</p>
            ) : (
              <div className="mt-10 grid gap-6 sm:grid-cols-3">
                {results.map((p) => (
                  <PerfumeCard key={p.id} perfume={p} />
                ))}
              </div>
            )}
            <div className="mt-12 flex flex-wrap gap-3">
              <button onClick={restart} className="btn-ghost">Start again</button>
              <Link to="/find-my-scent" className="btn-gold">Ask the full stylist</Link>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
};

export default QuizPage;
