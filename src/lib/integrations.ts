import { RoutePath } from '../data/elevatexData';

export const WHATSAPP_NUMBER = '94771234567';
export const WHATSAPP_DISPLAY = '+94 77 123 4567';

// Configure your live Tally.so webhook / form endpoint or PayHere merchant ID here or via VITE_ env vars
export const INTEGRATION_ENDPOINTS = {
  tallyWebhookUrl: import.meta.env.VITE_TALLY_WEBHOOK_URL || '',
  payhereMerchantId: import.meta.env.VITE_PAYHERE_MERCHANT_ID || '122XXXX',
  payhereSandbox: import.meta.env.VITE_PAYHERE_SANDBOX !== 'false',
  calComLink: import.meta.env.VITE_CALCOM_LINK || 'https://cal.com/elevatex/discovery-call',
};

export function getWhatsAppContextMessage(route: RoutePath): string {
  switch (route) {
    case '/academy':
      return 'Hi ElevateX Admissions, I am on the Academy page and would like details on Batch 01 enrollment and the LKR 10,000 seat reservation.';
    case '/digital':
      return 'Hi ElevateX Digital, I would like to request a Free 3-Minute Loom Video Audit for my brand and discuss growth retainers.';
    case '/talent':
      return 'Hi ElevateX Talent, I want to hire vetted AI-trained marketers or launch a Remote Growth Pod within 48 hours.';
    case '/advisory':
      return 'Hi ElevateX Advisory, I would like to schedule a Fractional CMO strategy discovery call.';
    default:
      return 'Hi ElevateX, I would like to learn more about your Academy, Digital Agency, Talent Pods, and Advisory ecosystem.';
  }
}

export function buildWhatsAppUrl(customMessage?: string, route: RoutePath = '/'): string {
  const text = customMessage || getWhatsAppContextMessage(route);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export interface TallySubmissionResult {
  ok: boolean;
  referenceId: string;
  deliveredToWebhook: boolean;
}

export async function submitToTallyWebhook(
  formType: 'seat_reservation' | 'loom_audit' | 'talent_request' | 'advisory_call',
  payload: Record<string, unknown>
): Promise<TallySubmissionResult> {
  const referenceId = `ELX-${Math.floor(100000 + Math.random() * 900000)}`;
  const body = {
    referenceId,
    formType,
    submittedAt: new Date().toISOString(),
    sourceUrl: typeof window !== 'undefined' ? window.location.href : 'https://elevatex.lk',
    ...payload,
  };

  const webhookUrl = INTEGRATION_ENDPOINTS.tallyWebhookUrl;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      return {
        ok: res.ok,
        referenceId,
        deliveredToWebhook: res.ok,
      };
    } catch {
      return {
        ok: true,
        referenceId,
        deliveredToWebhook: false,
      };
    }
  }

  return {
    ok: true,
    referenceId,
    deliveredToWebhook: false,
  };
}

export interface PayHereCheckoutParams {
  orderId: string;
  items: string;
  amount: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export function buildPayHereCheckoutPayload(params: PayHereCheckoutParams) {
  return {
    sandbox: INTEGRATION_ENDPOINTS.payhereSandbox,
    merchant_id: INTEGRATION_ENDPOINTS.payhereMerchantId,
    return_url: `${window.location.origin}/academy?payment=success&order=${params.orderId}`,
    cancel_url: `${window.location.origin}/academy?payment=cancelled&order=${params.orderId}`,
    notify_url: `${window.location.origin}/api/payhere-notify`,
    order_id: params.orderId,
    items: params.items,
    amount: params.amount.toFixed(2),
    currency: 'LKR',
    first_name: params.firstName,
    last_name: params.lastName,
    email: params.email,
    phone: params.phone,
    city: 'Colombo',
    country: 'Sri Lanka',
  };
}
