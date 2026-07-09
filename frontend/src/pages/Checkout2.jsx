





import React, { useContext, useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AddressManager2 from './AddressManager2.jsx';
import { createCheckoutSession, placeOrder } from '../apis/orderApi.js';
import { useStoreSettings } from '../context/StoreSettingsContext.jsx';
import { useCart } from '../context/CartContext.jsx';

// ── Step bar ──────────────────────────────────────────────────────────────────
const STEPS = ['Address', 'Payment', 'Review'];

const StepBar = ({ current }) => (
    <div className="flex items-center justify-center mb-10">
        {STEPS.map((label, i) => {
            const done = i < current;
            const active = i === current;
            return (
                <React.Fragment key={label}>
                    <div className="flex flex-col items-center gap-1.5">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300
                            ${done
                                ? 'bg-emerald-500 text-white'
                                : active
                                    ? 'bg-linear-to-br from-blue-500 to-cyan-400 text-white shadow-md shadow-blue-500/30'
                                    : 'bg-white text-zinc-400 border border-zinc-200'}`}>
                            {done
                                ? <i className="fa-solid fa-check text-[10px]" />
                                : i + 1}
                        </div>
                        <span className={`text-[10px] font-semibold tracking-widest uppercase
                            ${active ? 'text-blue-600' : done ? 'text-emerald-500' : 'text-zinc-400'}`}>
                            {label}
                        </span>
                    </div>
                    {i < STEPS.length - 1 && (
                        <div className={`h-px w-16 sm:w-20 mx-2 mb-5 transition-all duration-500
                            ${i < current ? 'bg-emerald-400' : 'bg-zinc-200'}`} />
                    )}
                </React.Fragment>
            );
        })}
    </div>
);

// ── Payment method picker ─────────────────────────────────────────────────────
const PAYMENT_METHODS = [
    { id: 'stripe', label: 'Credit / debit card', sub: 'Secured by Stripe', icon: 'fa-credit-card' },
    { id: 'cod', label: 'Cash on delivery', sub: 'Pay when it arrives', icon: 'fa-money-bill-wave' },
];

const PaymentMethodPicker = ({ method, onChange }) => (
    <div className="flex flex-col gap-3">
        {PAYMENT_METHODS.map(m => {
            const selected = method === m.id;
            return (
                <label key={m.id}
                    className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-200
                        ${selected
                            ? 'border-[1.5px] border-blue-400 bg-blue-50/60 shadow-sm shadow-blue-500/10'
                            : 'border border-zinc-200 hover:border-zinc-300 bg-white'}`}>
                    <input type="radio" name="paymentMethod" value={m.id}
                        checked={selected}
                        onChange={() => onChange(m.id)}
                        className="sr-only" />

                    {/* Icon box */}
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors
                        ${selected ? 'bg-linear-to-br from-blue-500 to-cyan-400' : 'bg-zinc-100'}`}>
                        <i className={`fa-solid ${m.icon} text-sm ${selected ? 'text-white' : 'text-zinc-500'}`} />
                    </div>

                    {/* Label */}
                    <div className="flex-1">
                        <p className="text-sm font-medium text-zinc-800">{m.label}</p>
                        <p className="text-xs text-zinc-400 mt-0.5">{m.sub}</p>
                    </div>

                    {/* Custom radio */}
                    <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 transition-all
                        ${selected ? 'border-blue-500 bg-blue-500' : 'border-zinc-300'}`}>
                        {selected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                </label>
            );
        })}
    </div>
);

// ── Step 3: Review ────────────────────────────────────────────────────────────
const SectionLabel = ({ children }) => (
    <p className="text-[10px] font-semibold tracking-widest uppercase text-zinc-400 mb-3">{children}</p>
);

const ReviewStep = ({ address, method, cartEntries, orphanedCount, subtotal, shippingFee, discountAmt, total, promoCode, taxAmount, taxRate, discount }) => (
    <div className="flex flex-col gap-5">

        {orphanedCount > 0 && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-2.5">
                <i className="fa-solid fa-circle-info text-amber-400 mt-0.5 shrink-0 text-xs" />
                <p className="text-xs text-amber-700 leading-relaxed">
                    {orphanedCount} item{orphanedCount !== 1 ? 's' : ''} in your cart {orphanedCount !== 1 ? 'are' : 'is'} no longer available and won't be included in this order.
                </p>
            </div>
        )}

        {/* Items */}
        <div>
            <SectionLabel>Items</SectionLabel>
            <div className="divide-y divide-zinc-100 rounded-xl border border-zinc-100 overflow-hidden">
                {cartEntries.map(({ product, quantity, size }, index) => (
                    <div key={product._id || index} className="flex items-center gap-4 px-4 py-3.5 bg-white">
                        <div className="w-12 h-12 rounded-lg bg-zinc-100 overflow-hidden shrink-0">
                            <img src={product.image} alt={product.name}
                                className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-zinc-800 truncate">{product.name}</p>
                            <p className="text-xs text-zinc-400 mt-0.5">
                                {size && `Size: ${size} · `}Qty: {quantity}
                            </p>
                        </div>
                        <p className="text-sm font-semibold text-zinc-900">
                            ₹{((product.new_price ?? 0) * (quantity ?? 0)).toLocaleString('en-IN')}
                        </p>
                    </div>
                ))}
            </div>
        </div>

        {/* Address */}
        <div>
            <SectionLabel>Deliver to</SectionLabel>
            <div className="rounded-xl border border-zinc-100 p-4 bg-white">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <p className="text-sm font-medium text-zinc-800">
                            {address?.firstName} {address?.lastName}
                        </p>
                        <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                            {address?.address1}{address?.address2 ? ', ' + address.address2 : ''}, {address?.city}, {address?.state} – {address?.pin}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5">{address?.phone}</p>
                    </div>
                    {address?.label && (
                        <span className="text-[10px] font-semibold uppercase tracking-widest px-2 py-1 rounded-full bg-blue-50 text-blue-600 shrink-0">
                            {address.label}
                        </span>
                    )}
                </div>
            </div>
        </div>

        {/* Payment */}
        <div>
            <SectionLabel>Payment</SectionLabel>
            <div className="rounded-xl border border-zinc-100 p-4 bg-white">
                <p className="text-sm font-medium text-zinc-800 flex items-center gap-2.5">
                    {method === 'stripe' && (
                        <><i className="fa-solid fa-credit-card text-blue-400 text-xs" /> Card payment via Stripe</>
                    )}
                    {method === 'cod' && (
                        <><i className="fa-solid fa-money-bill-wave text-emerald-500 text-xs" /> Cash on delivery</>
                    )}
                </p>
            </div>
        </div>

        {/* Price breakdown */}
        <div>
            <SectionLabel>Price breakdown</SectionLabel>
            <div className="rounded-xl border border-zinc-100 p-4 bg-white flex flex-col gap-2 text-sm">
                <div className="flex justify-between text-zinc-500">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmt > 0 && (
                    <div className="flex justify-between text-emerald-600">
                        <span>Promo ({promoCode?.toUpperCase()}) – {Math.round(discount * 100)}% off</span>
                        <span>−₹{discountAmt.toLocaleString('en-IN')}</span>
                    </div>
                )}
                <div className="flex justify-between text-zinc-500">
                    <span>Shipping</span>
                    <span className={shippingFee === 0 ? 'text-emerald-600 font-medium' : ''}>
                        {shippingFee === 0 ? 'Free' : `₹${shippingFee}`}
                    </span>
                </div>
                {taxAmount > 0 && (
                    <div className="flex justify-between text-zinc-400 text-xs pt-1">
                        <span>Includes Tax ({taxRate}%)</span>
                        <span>₹{taxAmount.toLocaleString('en-IN')}</span>
                    </div>
                )}
                <div className="flex justify-between font-bold text-zinc-900 text-[15px] border-t border-zinc-100 pt-3 mt-1">
                    <span>Total</span>
                    <span className="text-blue-600">₹{total.toLocaleString('en-IN')}</span>
                </div>
            </div>
        </div>
    </div>
);

// ── Loading skeleton — mirrors the step card shape ──
const CheckoutSkeleton = () => (
    <div className="max-w-150 mx-auto px-4 sm:px-6 py-10 sm:py-16" role="status" aria-label="Loading checkout">
        <div className="mb-8 flex flex-col items-center gap-4">
            <div className="h-3 w-20 bg-zinc-100 rounded animate-pulse" />
            <div className="h-9 w-40 bg-zinc-100 rounded animate-pulse" />
        </div>
        <div className="flex items-center justify-center gap-4 mb-10">
            {[0, 1, 2].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-zinc-100 animate-pulse" />
            ))}
        </div>
        <div className="bg-white rounded-2xl border border-zinc-100 p-6 sm:p-8 space-y-3 animate-pulse">
            <div className="h-5 w-48 bg-zinc-100 rounded mb-4" />
            <div className="h-16 bg-zinc-100 rounded-xl" />
            <div className="h-16 bg-zinc-100 rounded-xl" />
        </div>
    </div>
);

// ── Main Checkout ─────────────────────────────────────────────────────────────
const Checkout2 = () => {

    const navigate = useNavigate();
    const { cartItem, setCartItem, isCartLoading, cartError, getCartProduct } = useCart();
    const { storeSettings } = useStoreSettings();

    const shippingThreshold = Number(storeSettings?.freeShipAmt) || 999;
    const taxRate = Number(storeSettings?.taxRate) || 0;

    const [step, setStep] = useState(0);
    const [placing, setPlacing] = useState(false);
    const [apiError, setApiError] = useState('');

    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [savedAddresses, setSavedAddresses] = useState([]);
    const selectedAddress = savedAddresses.find(a => a._id === selectedAddressId) || null;

    const [paymentMethod, setPaymentMethod] = useState('stripe');
    const stripeFormRef = useRef(null);
    const [stripeReady, setStripeReady] = useState(false);

    // Guards against setState calls after navigating away mid-request
    // (e.g. Stripe redirect kicks in, or the user backs out fast).
    const isMountedRef = useRef(true);
    useEffect(() => {
        isMountedRef.current = true;
        return () => { isMountedRef.current = false; };
    }, []);

    const allEntries = cartItem || [];

    // A product can be deleted/unpublished after being added to cart but
    // before checkout. Without this split, `product.new_price` below would
    // throw on a null product and crash the checkout page outright — the
    // one place on the whole site where that absolutely cannot happen.
    const cartEntries = allEntries.filter(e => e?.product);
    const orphanedCount = allEntries.length - cartEntries.length;

    const subtotal = cartEntries.reduce((s, { product, quantity }) => s + (product?.new_price ?? 0) * (quantity ?? 0), 0);

    const savedPromo = (() => { try { return JSON.parse(sessionStorage.getItem('shopPromo') || 'null'); } catch { return null; } })();
    const discount = savedPromo?.discount ?? 0;
    const promoCode = savedPromo?.code ?? '';
    const discountAmt = Math.floor(subtotal * discount);
    const discountedSubtotal = subtotal - discountAmt;

    const shippingFee = discountedSubtotal >= shippingThreshold ? 0 : 99;

    // Total is Subtotal + Shipping only — tax is NOT added on top.
    const total = discountedSubtotal + shippingFee;

    // Inclusive tax, extracted purely for display/invoice purposes; it does
    // not change `total` above. Formula: Price - (Price / (1 + rate/100))
    const taxAmount = taxRate > 0 ? Math.round(discountedSubtotal - (discountedSubtotal / (1 + (taxRate / 100)))) : 0;

    const handleNext = () => {
        if (step === 0 && !selectedAddressId) {
            setApiError('Please select or add a delivery address.');
            return;
        }
        setApiError('');
        setStep(s => s + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePlaceOrder = async () => {
        setPlacing(true);
        setApiError('');
        const token = localStorage.getItem('auth-token');
        if (!token) {
            setApiError('You must be logged in to place an order.');
            setPlacing(false);
            return;
        }
        const items = cartEntries.map(({ product, quantity }) => ({
            // Was `product.id` — this schema uses Mongo's `_id` everywhere
            // else in the app. Sending `.id` here meant every order shipped
            // to the backend with productId: "undefined".
            productId: String(product._id),
            name: product.name,
            image: product.image,
            category: product.category,
            price: product.new_price,
            quantity: quantity,
        }));
        const basePayload = {
            items,
            shippingAddressId: selectedAddress?._id,
            shipping: selectedAddress,
            pricing: { subtotal, discountAmt, promoCode, discount, taxAmount, taxRate, shippingFee, total },
        };
        try {
            if (paymentMethod === 'cod') {
                const data = await placeOrder({ ...basePayload, payment: { method: 'cod' } });
                if (!data.success) {
                    if (isMountedRef.current) {
                        setApiError(data.error || 'Something went wrong. Please try again.');
                        setPlacing(false);
                    }
                    return;
                }
                finishOrder(data.orderId);
                return;
            }
            if (paymentMethod === 'stripe') {
                const orderData = await placeOrder({ ...basePayload, payment: { method: 'stripe' }, status: 'Pending' });
                if (!orderData.success) throw new Error(orderData.error || 'Failed to create order');
                const stripeData = await createCheckoutSession({ items, orderId: orderData.orderId });
                // Previously redirected unconditionally — if checkout_url was
                // ever missing, window.location.href = undefined left the
                // button stuck on "Placing order…" with no error shown.
                if (!stripeData?.checkout_url) {
                    throw new Error('Could not start payment. Please try again.');
                }
                window.location.href = stripeData.checkout_url;
            }
        } catch (err) {
            console.error('placeOrder error:', err);
            if (isMountedRef.current) {
                setApiError(err.message || 'Network error. Please check your connection and try again.');
                setPlacing(false);
            }
        }
    };

    const finishOrder = (orderId) => {
        if (setCartItem) setCartItem([]);
        sessionStorage.removeItem('shopPromo');
        sessionStorage.setItem('lastOrderId', orderId);
        navigate(`/order-success?orderId=${orderId}`);
    };

    /* ── Loading ── */
    if (isCartLoading) return <CheckoutSkeleton />;

    /* ── Cart failed to load — don't show a false "empty cart" ── */
    if (cartError) {
        return (
            <div className="max-w-xl mx-auto px-4 py-24 flex flex-col items-center text-center gap-5" role="alert">
                <div className="w-14 h-14 rounded-full bg-rose-50 flex items-center justify-center mb-2">
                    <i className="fa-solid fa-circle-exclamation text-rose-400 text-xl" />
                </div>
                <p className="text-zinc-800 font-medium">Couldn't load your cart</p>
                <p className="text-zinc-400 text-sm">{cartError}</p>
                <button
                    onClick={getCartProduct}
                    className="mt-2 px-6 py-3 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                    Try again
                </button>
            </div>
        );
    }

    if (cartEntries.length === 0) {
        return (
            <div className="max-w-xl mx-auto px-4 py-24 flex flex-col items-center text-center gap-5">
                <div className="w-14 h-14 rounded-full bg-zinc-100 flex items-center justify-center mb-2">
                    <i className="fa-solid fa-cart-shopping text-zinc-400 text-xl" />
                </div>
                <p className="text-zinc-800 font-medium">Your cart is empty</p>
                <p className="text-zinc-400 text-sm">Add some items before checking out.</p>
                <Link to="/">
                    <button className="mt-2 px-6 py-3 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                        Continue shopping
                    </button>
                </Link>
            </div>
        );
    }

    const stepTitles = ['Delivery address', 'How would you like to pay?', 'Review your order'];

    return (
        <div className="max-w-150 mx-auto px-4 sm:px-6 py-10 sm:py-16">

            {/* Header */}
            <div className="mb-8 text-center">
                <Link to="/cart"
                    className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-blue-500 transition-colors mb-5">
                    <i className="fa-solid fa-arrow-left text-[10px]" /> Back to cart
                </Link>
                <h1 className="text-3xl sm:text-4xl font-medium text-zinc-900 tracking-tight"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    Checkout
                </h1>
            </div>

            <StepBar current={step} />

            {/* Step card */}
            <div className="bg-white rounded-2xl border border-zinc-100 p-6 sm:p-8 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
                <h2 className="font-medium text-zinc-900 text-lg mb-6 tracking-tight"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {stepTitles[step]}
                </h2>

                {step === 0 && (
                    <AddressManager2
                        selectedId={selectedAddressId}
                        onSelect={setSelectedAddressId}
                        onAddressesReady={setSavedAddresses}
                    />
                )}

                {step === 1 && (
                    <>
                        <PaymentMethodPicker method={paymentMethod} onChange={setPaymentMethod} />
                        {paymentMethod === 'cod' && (
                            <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-3">
                                <i className="fa-solid fa-circle-info text-amber-400 mt-0.5 shrink-0" />
                                <p className="text-xs text-amber-700 leading-relaxed">
                                    A nominal handling fee of ₹29 may apply for cash on delivery orders.
                                </p>
                            </div>
                        )}
                    </>
                )}

                {step === 2 && (
                    <ReviewStep
                        address={selectedAddress}
                        method={paymentMethod}
                        cartEntries={cartEntries}
                        orphanedCount={orphanedCount}
                        subtotal={subtotal}
                        taxAmount={taxAmount}
                        taxRate={taxRate}
                        shippingFee={shippingFee}
                        discountAmt={discountAmt}
                        total={total}
                        promoCode={promoCode}
                        discount={discount}
                    />
                )}
            </div>

            {/* Error */}
            {apiError && (
                <div className="mt-3 p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3">
                    <i className="fa-solid fa-triangle-exclamation text-red-400 shrink-0" />
                    <p className="text-sm text-red-600">{apiError}</p>
                </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between items-center mt-5 gap-3">
                {step > 0 ? (
                    <button
                        onClick={() => { setStep(s => s - 1); setApiError(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-200 text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition-colors">
                        <i className="fa-solid fa-arrow-left text-[10px]" /> Back
                    </button>
                ) : <div />}

                {step < 2 ? (
                    <button onClick={handleNext}
                        className="ml-auto flex items-center gap-2 px-7 py-3 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-200">
                        Continue <i className="fa-solid fa-arrow-right text-[10px]" />
                    </button>
                ) : (
                    <button onClick={handlePlaceOrder} disabled={placing}
                        className="ml-auto flex items-center gap-2 px-7 py-3.5 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none">
                        {placing
                            ? <><i className="fa-solid fa-circle-notch fa-spin" /> Placing order…</>
                            : <><i className="fa-solid fa-lock text-[10px]" /> Place order · ₹{total.toLocaleString('en-IN')}</>
                        }
                    </button>
                )}
            </div>

            <p className="text-center text-zinc-400 text-[11px] mt-4 flex items-center justify-center gap-1.5">
                <i className="fa-solid fa-shield-halved" /> All transactions are encrypted & secure
            </p>

            <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&display=swap');`}</style>
        </div>
    );

};

export default Checkout2;