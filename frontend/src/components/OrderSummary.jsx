import { useState } from "react";
import { useCartStore } from "../stores/useCartStore";
import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";
import { toast } from "react-hot-toast";
import axios from "../lib/axios";

const OrderSummary = () => {
	const { total, subtotal, coupon, isCouponApplied, cart } = useCartStore();
	const [startingCheckout, setStartingCheckout] = useState(false);

	const savings = subtotal - total;
	const formattedSubtotal = subtotal.toFixed(2);
	const formattedTotal = total.toFixed(2);
	const formattedSavings = savings.toFixed(2);

	const handlePayment = async () => {
		setStartingCheckout(true);
		try {
			const { data } = await axios.post("/payments/create-checkout-session", {
				products: cart,
				couponCode: isCouponApplied ? coupon?.code : null,
			});

			if (!data.url) throw new Error("Missing Stripe Checkout URL");
			window.location.assign(data.url);
		} catch (error) {
			toast.error(error.response?.data?.message || "Couldn’t start checkout. Try again.");
			setStartingCheckout(false);
		}
	};

	return (
		<div
			className='space-y-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-6'
		>
			<p className='text-xl font-semibold text-[var(--accent)]'>Order summary</p>

			<div className='space-y-4'>
				<div className='space-y-2'>
					<dl className='flex items-center justify-between gap-4'>
						<dt className='text-base font-normal text-[var(--ink)]'>Original price</dt>
						<dd className='text-base font-medium text-[var(--ink)]'>${formattedSubtotal}</dd>
					</dl>

					{savings > 0 && (
						<dl className='flex items-center justify-between gap-4'>
							<dt className='text-base font-normal text-[var(--ink)]'>Savings</dt>
							<dd className='text-base font-medium text-[var(--accent)]'>-${formattedSavings}</dd>
						</dl>
					)}

					{coupon && isCouponApplied && (
						<dl className='flex items-center justify-between gap-4'>
							<dt className='text-base font-normal text-[var(--ink)]'>Coupon ({coupon.code})</dt>
							<dd className='text-base font-medium text-[var(--accent)]'>-{coupon.discountPercentage}%</dd>
						</dl>
					)}
					<dl className='flex items-center justify-between gap-4 border-t border-[var(--line)] pt-2'>
						<dt className='text-base font-bold text-[var(--ink)]'>Total</dt>
						<dd className='text-base font-bold text-[var(--accent)]' aria-live='polite'>
							<span key={total} className='order-total-amount'>${formattedTotal}</span>
						</dd>
					</dl>
				</div>

				<button
					type='button'
					className='flex w-full items-center justify-center rounded-lg bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--surface)] hover:bg-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[#b598b0]'
					onClick={handlePayment}
					disabled={startingCheckout}
				>
					{startingCheckout ? "Opening checkout…" : "Proceed to Checkout"}
				</button>

				<div className='flex items-center justify-center gap-2'>
					<span className='text-sm font-normal text-[var(--muted)]'>or</span>
					<Link
						to='/'
						className='inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] underline hover:text-[var(--accent)] hover:no-underline'
					>
						Continue Shopping
						<MoveRight size={16} />
					</Link>
				</div>
			</div>
		</div>
	);
};
export default OrderSummary;
