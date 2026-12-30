import { useState } from "react";
import { MessageCircle, Copy, Check } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import ConsentCheck from "@/components/ConsentCheck";
import { toast } from "@/hooks/use-toast";

const WHATSAPP_NUMBER = "27761328213"; // 0761328213 in international format

const schema = z.object({
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number too long")
    .regex(/^[0-9+\s\-()]+$/, "Phone number can only contain digits"),
});

const generateCode = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 5; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
  return `SCENT10-${suffix}`;
};

const DiscountCaptureSection = () => {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    const parsed = schema.safeParse({ email, phone });
    if (!parsed.success) {
      toast({ title: "Check your details", description: parsed.error.issues[0].message, variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const discountCode = generateCode();
    const { error } = await supabase.from("leads").insert({
      email: parsed.data.email.toLowerCase(),
      phone: parsed.data.phone,
      discount_code: discountCode,
      source: "homepage+consent",
    });
    setSubmitting(false);

    if (error) {
      if (error.code === "23505") {
        toast({
          title: "You're already on the list",
          description: "This email has already claimed a discount. Reach out on WhatsApp if you've lost your code.",
          variant: "destructive",
        });
      } else {
        toast({ title: "Something went wrong", description: error.message, variant: "destructive" });
      }
      return;
    }
    setCode(discountCode);
  };

  const copyCode = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappUrl = code
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hi Scent Studio, I'd like to claim my 10% off first order using code: ${code} (email: ${email})`
      )}`
    : "#";

  return (
    <section className="bg-background px-5 py-24 md:px-10 md:py-32" aria-labelledby="offer-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid items-center gap-10 border border-primary/35 p-6 md:grid-cols-2 md:gap-16 md:p-14">
          <div>
            <h2 id="offer-title" className="type-title text-foreground">Buy three, get <span className="italic gold-text">10% off</span></h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">Leave your email and WhatsApp number and your code shows up here straight away. One code per email.</p>
          </div>

          {!code ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="text-sm text-foreground" htmlFor="offer-email">Email address</label>
              <input
                id="offer-email"
                autoComplete="email"
                type="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                maxLength={255}
                className="-mt-2 min-h-12 w-full border border-input bg-card px-4 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <label className="text-sm text-foreground" htmlFor="offer-phone">WhatsApp number</label>
              <input
                id="offer-phone"
                autoComplete="tel"
                type="tel"
                inputMode="tel"
                placeholder="076 123 4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                maxLength={20}
                className="-mt-2 min-h-12 w-full border border-input bg-card px-4 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <ConsentCheck checked={consent} onChange={setConsent}>Scent Studio may email and WhatsApp me my code and occasional offers. I can opt out at any time.</ConsentCheck>
              <button
                type="submit"
                disabled={submitting}
                className="btn-gold w-full disabled:opacity-60"
              >
                {submitting ? "Getting your code" : "Get my code"}
              </button>
            </form>
          ) : (
            <div className="border border-primary/40 bg-card p-6 text-center sm:p-8">
              <p className="mb-2 text-sm text-muted-foreground">Your discount code</p>
              <div className="mb-5 flex items-center justify-center gap-3">
                <span className="font-display text-2xl tracking-[0.2em] text-primary sm:text-3xl">{code}</span>
                <button
                  onClick={copyCode}
                  aria-label="Copy code"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              <p className="mb-6 font-body text-sm leading-relaxed text-muted-foreground">
                Buy any 3 fragrances and send this code on WhatsApp to claim your 10% off.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Send code on WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DiscountCaptureSection;