import { useEffect, useState } from "react";
import { useCartStore } from "../stores/useCartStore";

const GiftCouponCard = () => {
	const [userInputCode, setUserInputCode] = useState(null);
	const { availableCoupon, coupon, isCouponApplied, applyCoupon, getMyCoupon, removeCoupon } = useCartStore();
	const code = userInputCode ?? coupon?.code ?? availableCoupon?.code ?? "";

	useEffect(() => {
		getMyCoupon();
	}, [getMyCoupon]);

	const handleApplyCoupon = () => {
		if (code.trim()) applyCoupon(code.trim());
	};

	const handleRemoveCoupon = async () => {
		await removeCoupon();
		setUserInputCode("");
	};

	return (
		<div
			className='space-y-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-6'
		>
			<div className='space-y-4'>
				<div>
					<label htmlFor='voucher' className='mb-2 block text-sm font-medium text-[var(--ink)]'>
						Do you have a voucher or gift card?
					</label>
					<input
						type='text'
						id='voucher'
						className='block w-full rounded-lg border border-[var(--line)] bg-[var(--lavender)]
            p-2.5 text-sm text-[var(--ink)] placeholder-[#756770] focus:border-[var(--accent)]
            focus:ring-[var(--accent)]'
						placeholder='Enter code here'
						value={code}
						onChange={(e) => setUserInputCode(e.target.value)}
						required
					/>
				</div>

				<button
					type='button'
					className='flex w-full items-center justify-center rounded-lg bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--surface)] hover:bg-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[#b598b0]'
					onClick={handleApplyCoupon}
				>
					Apply Code
				</button>
			</div>
			{isCouponApplied && coupon && (
				<div className='mt-4'>
					<h3 className='text-lg font-medium text-[var(--ink)]'>Applied Coupon</h3>

					<p className='mt-2 text-sm text-[var(--muted)]'>
						{coupon.code} - {coupon.discountPercentage}% off
					</p>

					<button
						type='button'
						className='mt-2 flex w-full items-center justify-center rounded-lg bg-red-600
            px-5 py-2.5 text-sm font-medium text-[var(--surface)] hover:bg-red-700 focus:outline-none
             focus:ring-4 focus:ring-red-300'
						onClick={handleRemoveCoupon}
					>
						Remove Coupon
					</button>
				</div>
			)}

			{availableCoupon && availableCoupon.code !== coupon?.code && (
				<div className='mt-4'>
					<h3 className='text-lg font-medium text-[var(--ink)]'>Your Available Coupon:</h3>
					<p className='mt-2 text-sm text-[var(--muted)]'>
						{availableCoupon.code} - {availableCoupon.discountPercentage}% off
					</p>
				</div>
			)}
		</div>
	);
};
export default GiftCouponCard;
