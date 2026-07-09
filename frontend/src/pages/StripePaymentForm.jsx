import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
    Elements,
    PaymentElement,
    useStripe,
    useElements,
} from '@stripe/react-stripe-js';
import { createCheckoutSession } from '../apis/orderApi.js';

/* ─────────────────────────────────────────────────
   1. Initialize Stripe with your PUBLISHABLE key
   (this is safe to expose client-side — NOT the secret key)
───────────────────────────────────────────────── */
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

/* ─────────────────────────────────────────────────
   Inner form — must live INSIDE <Elements> to use
   useStripe() / useElements() hooks
───────────────────────────────────────────────── */
const StripeCheckoutForm = ({ onReady, onError, formRef }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [elementsReady, setElementsReady] = useState(false);

    /* ── Expose a submit function to the parent via ref ──
       Checkout.jsx calls formRef.current.submit() when user clicks "Place Order" */
    useEffect(() => {
        if (!formRef) return;
        formRef.current = {
            submit: async () => {
                if (!stripe || !elements) {
                    return { error: 'Payment form is not ready yet.' };
                }

                // Validate the PaymentElement fields first (no redirect needed for this step)
                const { error: submitError } = await elements.submit();
                if (submitError) {
                    return { error: submitError.message };
                }

                return { success: true }; // actual confirmCardPayment happens after order creation
            },
            confirmPayment: async (clientSecret, returnUrl) => {
                const { error, paymentIntent } = await stripe.confirmPayment({
                    elements,
                    clientSecret,
                    confirmParams: { return_url: returnUrl },
                    redirect: 'if_required', // stay on page if no 3DS redirect needed
                });

                if (error) return { error: error.message };
                return { success: true, paymentIntent };
            },
        };
    }, [stripe, elements, formRef]);

    return (
        <div className="flex flex-col gap-4">
            <PaymentElement
                onReady={() => { setElementsReady(true); onReady?.(); }}
                options={{
                    layout: 'tabs',
                    fields: { billingDetails: 'auto' },
                }}
            />
            {!elementsReady && (
                <div className="flex items-center justify-center py-8">
                    <i className="fa-solid fa-circle-notch fa-spin text-zinc-300 text-xl" />
                </div>
            )}
        </div>
    );
};

/* ─────────────────────────────────────────────────
   OUTER wrapper — fetches a PaymentIntent clientSecret
   from your backend, then mounts <Elements>
   
   Props:
     amount         — total in smallest currency unit handled server-side (pass rupees, backend × 100)
     onReady        — called once Stripe Elements has mounted
     formRef        — ref object; parent calls formRef.current.submit() / .confirmPayment()
───────────────────────────────────────────────── */
const StripePaymentForm = ({ amount, formRef, onReady }) => {
    const [clientSecret, setClientSecret] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!amount || amount <= 0) return;

        const createIntent = async () => {
            setLoading(true);
            setError('');
            try {
                // const res = await fetch(api_paths.createCheckoutSession, {
                //     method: 'POST',
                //     headers: {
                //         'Content-Type': 'application/json',
                //         'auth-token': localStorage.getItem('auth-token') || '',
                //     },
                //     body: JSON.stringify({ amount }), // backend converts to paise/cents
                // });
                // const data = await res.json();

                const data = await createCheckoutSession({ amount });

                if (!data.clientSecret) {
                    setError(data.error || 'Could not initialize payment.');
                    setLoading(false);
                    return;
                }
                setClientSecret(data.clientSecret);
            } catch (err) {
                console.error('createCheckoutSession error:', err);
                setError('Network error. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        createIntent();
    }, [amount]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-10 gap-3">
                <i className="fa-solid fa-circle-notch fa-spin text-zinc-300 text-2xl" />
                <p className="text-xs text-zinc-400">Initializing secure payment…</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-3">
                <i className="fa-solid fa-triangle-exclamation text-rose-500 mt-0.5" />
                <p className="text-xs text-rose-600 leading-relaxed">{error}</p>
            </div>
        );
    }

    if (!clientSecret) return null;

    const appearance = { theme: 'stripe' };
    const options = { clientSecret, appearance };

    return (
        // <Elements
        //     stripe={stripePromise}
        //     options={{
        //         clientSecret,
        //         appearance: {
        //             theme: 'stripe',
        //             variables: {
        //                 colorPrimary: '#18181b',       // zinc-900 — matches your checkout theme
        //                 colorBackground: '#ffffff',
        //                 colorText: '#27272a',
        //                 colorDanger: '#f43f5e',
        //                 fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        //                 borderRadius: '12px',
        //                 spacingUnit: '4px',
        //             },
        //             rules: {
        //                 '.Input': {
        //                     border: '1px solid #e4e4e7',
        //                     boxShadow: 'none',
        //                     padding: '12px',
        //                 },
        //                 '.Input:focus': {
        //                     border: '1px solid #a1a1aa',
        //                     boxShadow: '0 0 0 2px #f4f4f5',
        //                 },
        //                 '.Label': {
        //                     fontSize: '12px',
        //                     fontWeight: '600',
        //                     textTransform: 'uppercase',
        //                     letterSpacing: '0.05em',
        //                     color: '#71717a',
        //                 },
        //             },
        //         },
        //     }}
        // >
        //     <StripeCheckoutForm formRef={formRef} onReady={onReady} />
        // </Elements>


        clientSecret && (
            <Elements options={options} stripe={stripePromise} >
                {/* <form onSubmit={handleSubmit} className="payment-form">
                    <PaymentElement />
                    <button
                        disabled={isProcessing || !stripe || !elements}
                        style={{ marginTop: '20px', padding: '10px 20px', width: '100%' }}
                    >
                        {isProcessing ? "Processing..." : "Pay Now"}
                    </button>
                    {errorMessage && <div style={{ color: 'red', marginTop: '10px' }}>{errorMessage}</div>}
                </form> */}
                <StripeCheckoutForm formRef={formRef} onReady={onReady} />
            </Elements>
        )

    );
};

export default StripePaymentForm;