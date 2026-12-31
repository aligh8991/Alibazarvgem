/**
 * Server-side payment verification contract (Cloudflare Worker / Node / Edge Function).
 * NEVER put your merchant_id or PSP API key inside the Vite frontend bundle.
 */

export interface VerifyPaymentInput {
  authority: string;
  expectedAmountRial: number;
  merchantId: string;
}

export async function verifyPaymentCallback(input: VerifyPaymentInput) {
  const response = await fetch('https://payment.zarinpal.com/pg/v4/payment/verify.json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      merchant_id: input.merchantId,
      authority: input.authority,
      amount: input.expectedAmountRial
    })
  });

  if (!response.ok) {
    return { verified: false, reason: 'psp_http_error' };
  }

  const data = (await response.json()) as {
    data?: { code?: number; ref_id?: number };
    errors?: { message?: string };
  };

  if (data.data?.code === 100 || data.data?.code === 101) {
    return { verified: true, refId: data.data.ref_id };
  }

  return { verified: false, reason: data.errors?.message ?? 'verification_failed' };
}
