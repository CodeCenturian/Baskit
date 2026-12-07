import mongoose from 'mongoose';
import Coupon from '../models/coupon.model.js';
import Order from '../models/order.model.js';
import Product from '../models/product.model.js';
import stripe from '../lib/stripe.js';

export const createCheckoutSesssion = async (req, res) => {
    const { products, couponCode } = req.body;

    if (!Array.isArray(products) || products.length === 0 || products.some((item) =>
        !mongoose.isObjectIdOrHexString(item?._id) || !Number.isSafeInteger(item.quantity) || item.quantity < 1
    )) {
        return res.status(400).json({ message: 'Your bag contains invalid items.' });
    }

    try {
        const catalog = await Product.find({ _id: { $in: products.map((item) => item._id) } });
        const byId = new Map(catalog.map((product) => [product.id, product]));
        if (products.some((item) => !byId.has(item._id))) {
            return res.status(400).json({ message: 'A product in your bag is no longer available.' });
        }

        const coupon = couponCode ? await Coupon.findOne({
            code: couponCode,
            userId: req.user._id,
            isActive: true,
            expirationDate: { $gt: new Date() },
        }) : null;
        if (couponCode && !coupon) {
            return res.status(400).json({ message: 'This coupon is no longer available. Remove it to continue.' });
        }

        const lineItems = products.map(({ _id, quantity }) => {
            const { name, image, price } = byId.get(_id);
            return {
                price_data: {
                    currency: 'usd',
                    product_data: { name, images: [image] },
                    unit_amount: Math.round(price * 100),
                },
                quantity,
            };
        });

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: `${process.env.CLIENT_URL}/purchase-success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.CLIENT_URL}/purchase-cancel`,
            discounts: coupon ? [{ coupon: await createStripeCoupon(coupon.discountPercentage) }] : [],
            metadata: {
                userId: req.user._id.toString(),
                couponCode: coupon?.code ?? '',
                products: JSON.stringify(products.map(({ _id, quantity }, index) => ({
                    id: _id,
                    quantity,
                    price: lineItems[index].price_data.unit_amount / 100,
                }))),
            },
        });

        if (session.amount_total > 200) await createNewCoupon(req.user._id);

        return res.json({ id: session.id, url: session.url, totalAmount: session.amount_total });
    } catch (error) {
        console.error('Could not create a checkout session:', error.message);
        return res.status(502).json({ message: 'Couldn’t start checkout. Try again.' });
    }
};

export const checkoutSuccess = async (req, res) => {
    const { session_id } = req.body;
    if (typeof session_id !== 'string' || !session_id) {
        return res.status(400).json({ message: 'A checkout session ID is required.' });
    }

    try {
        const session = await stripe.checkout.sessions.retrieve(session_id);
        if (session.metadata?.userId !== req.user._id.toString()) {
            return res.status(404).json({ message: 'Order not found.' });
        }

        const completedFreeOrder = session.payment_status === 'no_payment_required' && session.amount_total === 0;
        if (session.status !== 'complete' || (session.payment_status !== 'paid' && !completedFreeOrder)) {
            return res.status(409).json({ message: 'Stripe hasn’t confirmed this payment.' });
        }

        const filter = { stripeSessionId: session.id, userId: req.user._id };
        const products = JSON.parse(session.metadata.products);
        const now = new Date();
        const order = {
            products: products.map(({ id, quantity, price }) => ({ productId: id, quantity, price })),
            totalAmount: session.amount_total / 100,
            createdAt: now,
            updatedAt: now,
        };

        let savedOrder;
        let created = false;
        try {
            const result = await Order.findOneAndUpdate(filter, { $setOnInsert: order }, {
                upsert: true,
                new: true,
                runValidators: true,
                includeResultMetadata: true,
                timestamps: false,
            });
            savedOrder = result.value;
            created = Boolean(result.lastErrorObject.upserted);
        } catch (error) {
            if (error.code !== 11000) throw error;
            savedOrder = await Order.findOne(filter);
            if (!savedOrder) throw error;
        }

        if (session.metadata.couponCode && session.total_details?.amount_discount > 0) {
            await Coupon.updateOne({ code: session.metadata.couponCode, userId: req.user._id }, { isActive: false });
        }

        return res.json({ success: true, orderId: savedOrder._id, created });
    } catch (error) {
        console.error('Could not confirm checkout:', error.message);
        return res.status(500).json({ message: 'Couldn’t confirm this order. Try again.' });
    }
};

async function createStripeCoupon(discountPercentage) {
    const coupon = await stripe.coupons.create({ duration: 'once', percent_off: discountPercentage });
    return coupon.id;
}

async function createNewCoupon(userId) {
    return Coupon.create({
        code: 'GIFT' + Math.random().toString().slice(2, 8).toUpperCase(),
        discountPercentage: 20,
        expirationDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        userId,
    });
}
