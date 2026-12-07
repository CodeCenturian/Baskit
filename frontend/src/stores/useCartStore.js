import { create } from "zustand";
import axiosInstance from "../lib/axios";
import { toast } from "react-hot-toast";

export const useCartStore = create((set, get) => ({
	cart: [],
	coupon: null,
	availableCoupon: null,
	total: 0,
	subtotal: 0,
	isCouponApplied: false,

	getMyCoupon: async () => {
		try {
			const response = await axiosInstance.get("/coupons");
			const now = new Date();
			const availableCoupon = response.data.find((coupon) => new Date(coupon.expirationDate) > now);
			set({ availableCoupon: availableCoupon ?? null });
		} catch (error) {
			console.error("Error fetching coupon:", error);
		}
	},
	applyCoupon: async (code) => {
		try {
			const response = await axiosInstance.post("/coupons/validate", { code });
			set({ coupon: response.data, isCouponApplied: true });
			get().calculateTotals();
			toast.success("Coupon applied successfully");
		} catch (error) {
			toast.error(error.response?.data?.message || "Failed to apply coupon");
		}
	},
	removeCoupon: () => {
		set({ coupon: null, isCouponApplied: false });
		get().calculateTotals();
		toast.success("Coupon removed");
	},

	getCartItems: async () => {
		try {
			const res = await axiosInstance.get("/cart");
			set({ cart: res.data });
			get().calculateTotals();
		} catch (error) {
			set({ cart: [], subtotal: 0, total: 0 });
			toast.error(error.response?.data?.message || "Couldn’t load your bag");
		}
	},
	clearCart: async () => {
		set({ cart: [], coupon: null, availableCoupon: null, isCouponApplied: false, total: 0, subtotal: 0 });
	},
	addToCart: async (product) => {
		try {
			const { data } = await axiosInstance.post("/cart", { productId: product._id });
			const { quantity } = data.find((item) => item._id === product._id);
			toast.success("Product added to cart");

			set((prevState) => {
				const existingItem = prevState.cart.find((item) => item._id === product._id);
				const newCart = existingItem
					? prevState.cart.map((item) =>
							item._id === product._id ? { ...item, quantity } : item
					  )
					: [...prevState.cart, { ...product, quantity }];
				return { cart: newCart };
			});
			get().calculateTotals();
		} catch (error) {
			toast.error(error.response?.data?.message || "Couldn’t add this item to your bag");
		}
	},
	removeFromCart: async (productId) => {
		await axiosInstance.delete(`/cart/${productId}`);
		set((prevState) => ({ cart: prevState.cart.filter((item) => item._id !== productId) }));
		get().calculateTotals();
	},
	updateQuantity: async (productId, quantity) => {
		if (quantity === 0) {
			get().removeFromCart(productId);
			return;
		}

		await axiosInstance.put(`/cart/${productId}`, { quantity });

		set((prevState) => ({
			cart: prevState.cart.map((item) => (item._id === productId ? { ...item, quantity } : item)),
		}));
		get().calculateTotals();
	},
	calculateTotals: () => {
		const { cart, coupon, isCouponApplied } = get();
		const subtotalCents = cart.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
		const discountPercent = isCouponApplied ? Number(coupon?.discountPercentage) : 0;
		const discountCents = Number.isFinite(discountPercent) ? Math.round(subtotalCents * discountPercent / 100) : 0;
		set({ subtotal: subtotalCents / 100, total: (subtotalCents - discountCents) / 100 });
	},
}));
