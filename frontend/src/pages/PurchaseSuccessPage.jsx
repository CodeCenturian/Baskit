import { ArrowRight, CircleAlert, CircleCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import Confetti from "react-confetti";
import { useCartStore } from "../stores/useCartStore";
import axios from "../lib/axios";

export default function PurchaseSuccessPage() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const clearCart = useCartStore((state) => state.clearCart);
  const reduceMotion = useReducedMotion();
  const request = useRef(null);
  const [confirmedSession, setConfirmedSession] = useState(null);
  const [failedSession, setFailedSession] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!sessionId) return;

    if (request.current?.sessionId !== sessionId || request.current.attempt !== attempt) {
      request.current = {
        sessionId,
        attempt,
        confirmation: axios.post("/payments/checkout-success", { session_id: sessionId }),
      };
    }

    let active = true;
    request.current.confirmation.then(({ data }) => {
      if (!active) return;
      if (!data?.success || !data.orderId) {
        setFailedSession(sessionId);
        return;
      }
      if (data.created) clearCart();
      setConfirmedSession({ sessionId, orderId: data.orderId });
    }, () => {
      if (active) setFailedSession(sessionId);
    });

    return () => { active = false; };
  }, [sessionId, attempt, clearCart]);

  const orderId = sessionId && confirmedSession?.sessionId === sessionId ? confirmedSession.orderId : null;
  const failed = !sessionId || failedSession === sessionId;
  const pending = !orderId && !failed;

  function retryConfirmation() {
    setFailedSession(null);
    setAttempt((current) => current + 1);
  }

  return (
    <div className="shell page-section">
      {orderId && !reduceMotion && (
        <Confetti
          key={orderId}
          className="purchase-confetti"
          style={{ position: "fixed" }}
          aria-hidden="true"
          numberOfPieces={120}
          recycle={false}
          tweenDuration={900}
        />
      )}
      <section className="empty-state purchase-state" aria-labelledby="purchase-title" aria-live="polite">
        {orderId && <CircleCheck size={36} aria-hidden="true" />}
        {failed && <CircleAlert size={36} aria-hidden="true" />}
        <h1 className="page-title" id="purchase-title">
          {pending ? "Confirming your order…" : orderId ? "Thank you for your order." : "We couldn’t confirm your order."}
        </h1>
        {orderId && <p className="purchase-order-id">Order ID <strong>{orderId}</strong></p>}
        {failed && <p>Check your Stripe receipt for payment details.</p>}
        {failed && sessionId && (
          <button className="button button-outline" type="button" onClick={retryConfirmation}>Try again</button>
        )}
        {!pending && <Link className="button button-primary" to="/#collections">Continue shopping <ArrowRight size={17} /></Link>}
      </section>
    </div>
  );
}
