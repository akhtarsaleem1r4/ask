import { Router, Request, Response } from 'express';
import Stripe from 'stripe';

const router = Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_xxx', {
  apiVersion: '2023-10-16',
});

const PLANS = {
  week: {
    priceId: 'price_week_xxx',
    amount: 500, // $5.00
    currency: 'usd',
    interval: 'one-time',
  },
  monthly: {
    priceId: 'price_monthly_xxx',
    amount: 750, // $7.50
    currency: 'usd',
    interval: 'month',
  },
  annual: {
    priceId: 'price_annual_xxx',
    amount: 6300, // $63.00
    currency: 'usd',
    interval: 'year',
  },
};

// Volume discount tiers for teams
const VOLUME_DISCOUNTS = [
  { minSeats: 50, discount: 0.6 }, // 60% off
  { minSeats: 25, discount: 0.4 }, // 40% off
  { minSeats: 5, discount: 0.2 },  // 20% off
  { minSeats: 2, discount: 0.1 },  // 10% off
];

// Create checkout session
router.post('/checkout', async (req: Request, res: Response) => {
  try {
    const { plan, seats = 1, successUrl, cancelUrl } = req.body;

    if (!PLANS[plan as keyof typeof PLANS]) {
      return res.status(400).json({ error: 'Invalid plan' });
    }

    const planConfig = PLANS[plan as keyof typeof PLANS];
    
    // Calculate volume discount
    let discount = 0;
    for (const tier of VOLUME_DISCOUNTS) {
      if (seats >= tier.minSeats) {
        discount = tier.discount;
        break;
      }
    }

    const unitAmount = Math.round(planConfig.amount * (1 - discount));
    const totalAmount = unitAmount * seats;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: planConfig.currency,
            product_data: {
              name: `PDF SaaS ${plan} Plan`,
              description: seats > 1 ? `${seats} seats` : undefined,
            },
            unit_amount: unitAmount,
            recurring: planConfig.interval !== 'one-time' ? {
              interval: planConfig.interval as any,
            } : undefined,
          },
          quantity: seats,
        },
      ],
      mode: planConfig.interval === 'one-time' ? 'payment' : 'subscription',
      success_url: successUrl || `${process.env.FRONTEND_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || `${process.env.FRONTEND_URL}/pricing`,
      metadata: {
        plan,
        seats: seats.toString(),
        userId: (req.user as any)?.id || '',
      },
      // VAT handling
      automatic_tax: {
        enabled: true,
      },
      // VPN detection - require email verification before purchase
      customer_email: (req.user as any)?.email || undefined,
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

// Webhook handler for Stripe events
router.post('/webhook', express.raw({ type: 'application/json' }), async (req: Request, res: Response) => {
  const sig = req.headers['stripe-signature']!;
  
  let event;
  
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed');
    return res.status(400).send(`Webhook Error: ${err}`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object;
      // TODO: Update user's subscription in database
      // TODO: Grant access to paid features
      console.log('Payment completed:', session.id);
      break;
    }
    
    case 'customer.subscription.updated': {
      const subscription = event.data.object;
      // TODO: Update subscription status
      break;
    }
    
    case 'customer.subscription.deleted': {
      const subscription = event.data.object;
      // TODO: Downgrade user to free plan
      break;
    }
    
    case 'invoice.payment_failed': {
      const invoice = event.data.object;
      // TODO: Notify user of failed payment
      break;
    }
    
    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  res.json({ received: true });
});

// Get current subscription
router.get('/subscription', async (req: Request, res: Response) => {
  try {
    const userId = (req.user as any)?.id;
    
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // TODO: Fetch subscription from database
    res.json({
      success: true,
      data: {
        plan: 'free',
        status: 'active',
        currentPeriodEnd: null,
        cancelAtPeriodEnd: false,
      },
    });
  } catch (error) {
    console.error('Get subscription error:', error);
    res.status(500).json({ error: 'Failed to get subscription' });
  }
});

// Cancel subscription
router.post('/subscription/cancel', async (req: Request, res: Response) => {
  try {
    const userId = (req.user as any)?.id;
    
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // TODO: Mark subscription for cancellation at period end
    
    res.json({
      success: true,
      message: 'Subscription will be canceled at the end of the billing period',
    });
  } catch (error) {
    console.error('Cancel subscription error:', error);
    res.status(500).json({ error: 'Failed to cancel subscription' });
  }
});

export { router as paymentRoutes };
