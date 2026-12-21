import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Wand2 } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import MagicBurst from "./MagicBurst";

/**
 * The payment provider's hosted checkout page. Until it is set, nothing can be paid here and the page
 * says so. Card details are only ever entered on the provider's page, never on this one.
 * After a payment, the provider sends the customer back to /thanks.
 */
const CHECKOUT_URL = import.meta.env.VITE_CHECKOUT_URL as string | undefined;

const panel = "rounded-3xl border border-white/10 bg-black/40 p-7 backdrop-blur-2xl sm:p-9";
const button =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-slate-950 transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

const Revealed = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <motion.div
    role="status"
    initial={{ opacity: 0, scale: 0.6, rotate: -4 }}
    animate={{ opacity: 1, scale: 1, rotate: 0 }}
    transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.25 }}
    className={`${panel} text-center shadow-[0_0_120px_-20px_rgba(217,70,239,0.6)]`}
  >
    <Sparkles className="mx-auto h-12 w-12 text-fuchsia-300" />
    <h1 className="mt-5 text-3xl font-bold tracking-tight text-white">{title}</h1>
    <div className="mt-3 text-sm leading-relaxed text-white/70">{children}</div>
  </motion.div>
);

const Frame = ({ children }: { children: React.ReactNode }) => (
  <PageTransition>
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">{children}</div>
    </div>
  </PageTransition>
);

const Pay = () => {
  const [params] = useSearchParams();
  const [round, setRound] = useState(0);

  const product = params.get("product")?.trim().slice(0, 80);
  const category = params.get("category")?.trim().slice(0, 40);
  const amount = Number(params.get("amount"));
  const price = amount > 0 && amount < 1_000_000 ? `$${amount.toFixed(2)}` : null;

  if (round > 0) {
    return (
      <Frame>
        <MagicBurst key={round} />
        <Revealed key={`card-${round}`} title="That's the magic">
          <p>This was a preview. No payment was made and you were not charged.</p>
          <button type="button" onClick={() => setRound(round + 1)} className={`${button} mt-7`}>
            <Wand2 className="h-4 w-4" /> Again
          </button>
          <button type="button" onClick={() => setRound(0)} className="mt-4 text-sm text-white/60 underline hover:text-white">
            Back to checkout
          </button>
        </Revealed>
      </Frame>
    );
  }

  return (
    <Frame>
      <div className={panel}>
        <p className="text-sm font-medium text-fuchsia-300">Magic checkout</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">{product ? "Your order" : "Nothing to pay yet"}</h1>

        {product ? (
          <div className="mt-7 flex items-start justify-between gap-6 border-y border-white/10 py-5">
            <div className="min-w-0">
              <p className="break-words font-semibold text-white">{product}</p>
              {category && <p className="mt-1 text-sm text-white/60">{category}</p>}
            </div>
            {price && <p className="shrink-0 text-lg font-semibold tabular-nums text-white">{price}</p>}
          </div>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-white/70">When you buy something from Anoneurx, you finish your order here.</p>
        )}

        {CHECKOUT_URL && product ? (
          <>
            <a href={`${CHECKOUT_URL}${CHECKOUT_URL.includes("?") ? "&" : "?"}${params}`} className={`${button} mt-7`}>
              Continue to payment <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-4 text-center text-xs text-white/60">You pay on our payment provider's secure page.</p>
          </>
        ) : (
          <>
            {product && !CHECKOUT_URL && (
              <p className="mt-6 rounded-xl bg-amber-400/10 px-4 py-3 text-sm leading-relaxed text-amber-200">
                Online payments aren't open yet, so you can't be charged. To arrange a payment,{" "}
                <Link to="/contact" className="underline">contact us</Link>.
              </p>
            )}
            <button type="button" onClick={() => setRound(1)} className={`${button} mt-7`}>
              <Wand2 className="h-4 w-4" /> Preview the magic
            </button>
          </>
        )}
      </div>
    </Frame>
  );
};

/** Where the payment provider sends the customer back. It can't check the payment, so it doesn't claim one. */
export const Thanks = () => (
  <Frame>
    <MagicBurst />
    <Revealed title="Thank you">
      <p>If you just paid, your receipt comes by email from our payment provider. Didn't get one? We'll sort it out.</p>
      <Link to="/support" className={`${button} mt-7`}>Get support</Link>
    </Revealed>
  </Frame>
);

export default Pay;
