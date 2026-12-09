import { NextRequest, NextResponse } from 'next/server';
import { photoCategories } from '@/data/photos';

const GRAPH_API = 'https://graph.facebook.com/v21.0';

function getConfig() {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const templateName = process.env.WHATSAPP_PHOTO_TEMPLATE || 'gravity_gallery_photo';
  return { phoneNumberId, accessToken, templateName };
}

interface SendResult {
  image: string;
  ok: boolean;
  error?: string;
}

async function sendTemplateImage(
  phoneNumberId: string,
  accessToken: string,
  templateName: string,
  to: string,
  imageUrl: string,
  caption: string
): Promise<SendResult> {
  const res = await fetch(`${GRAPH_API}/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'template',
      template: {
        name: templateName,
        language: { code: 'en' },
        components: [
          {
            type: 'header',
            parameters: [{ type: 'image', image: { link: imageUrl } }],
          },
          {
            type: 'body',
            parameters: [{ type: 'text', text: caption }],
          },
        ],
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    return { image: imageUrl, ok: false, error: body.slice(0, 300) };
  }
  return { image: imageUrl, ok: true };
}

export async function POST(req: NextRequest) {
  const { phoneNumberId, accessToken, templateName } = getConfig();
  if (!phoneNumberId || !accessToken) {
    return NextResponse.json(
      { error: 'WhatsApp Cloud API is not configured. Set WHATSAPP_PHONE_NUMBER_ID and WHATSAPP_ACCESS_TOKEN.' },
      { status: 503 }
    );
  }

  let body: { phone?: string; category?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  // Normalize: digits only; prefix 91 for 10-digit Indian numbers
  let to = (body.phone || '').replace(/\D/g, '');
  if (to.length === 10) to = `91${to}`;
  if (to.length < 11 || to.length > 15) {
    return NextResponse.json({ error: 'Invalid phone number' }, { status: 400 });
  }

  const categoryId = body.category || 'all';
  const categories =
    categoryId === 'all'
      ? photoCategories
      : photoCategories.filter((c) => c.id === categoryId);
  if (categories.length === 0) {
    return NextResponse.json({ error: 'Unknown category' }, { status: 400 });
  }

  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin).replace(/\/$/, '');

  const results: SendResult[] = [];
  for (const cat of categories) {
    for (const src of cat.images) {
      const imageUrl = `${baseUrl}${src}`;
      const caption = `${cat.title} — Gravity Homestays`;
      const result = await sendTemplateImage(phoneNumberId, accessToken, templateName, to, imageUrl, caption);
      results.push(result);
      // Small delay to stay within rate limits
      await new Promise((r) => setTimeout(r, 300));
    }
  }

  const sent = results.filter((r) => r.ok).length;
  const failed = results.filter((r) => !r.ok);

  return NextResponse.json({
    sent,
    failed: failed.length,
    errors: failed.slice(0, 5).map((f) => ({ image: f.image, error: f.error })),
  });
}
