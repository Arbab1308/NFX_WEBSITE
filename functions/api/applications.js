
/*
 * NITISHFX PRIVATE MENTORSHIP
 * Cloudflare Pages Application API
 * D1 Database + Turnstile Verification
 */

const MAX_BODY_SIZE = 12000;

const EXPERIENCE = [
  "beginner",
  "1-3",
  "3-5",
  "5+"
];

const INVESTMENT = [
  "50000-100000",
  "100000-300000",
  "300000+"
];

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function clean(value, maxLength) {
  return typeof value === "string"
    ? value.trim().slice(0, maxLength)
    : "";
}

async function verifyTurnstile(token, secret, ip) {
  if (!token || !secret) {
    return false;
  }

  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);

  if (ip) {
    form.append("remoteip", ip);
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(8000)
    }
  );

  if (!response.ok) {
    return false;
  }

  const result = await response.json();

  return result.success === true;
}

export async function onRequestPost({ request, env }) {
  try {
    if (!env.DB || !env.TURNSTILE_SECRET_KEY) {
      console.error("Required Cloudflare bindings missing");

      return json({
        success: false,
        message: "Service temporarily unavailable."
      }, 503);
    }

    const origin = request.headers.get("Origin");

    if (origin && origin !== new URL(request.url).origin) {
      return json({
        success: false,
        message: "Invalid request origin."
      }, 403);
    }

    const contentType = request.headers.get("Content-Type") || "";

    if (!contentType.toLowerCase().includes("application/json")) {
      return json({
        success: false,
        message: "JSON content type required."
      }, 415);
    }

    const declaredLength = Number(
      request.headers.get("Content-Length") || 0
    );

    if (declaredLength > MAX_BODY_SIZE) {
      return json({
        success: false,
        message: "Application is too large."
      }, 413);
    }

    const bodyText = await request.text();

    if (bodyText.length > MAX_BODY_SIZE) {
      return json({
        success: false,
        message: "Application is too large."
      }, 413);
    }

    let data;

    try {
      data = JSON.parse(bodyText);
    } catch {
      return json({
        success: false,
        message: "Invalid application format."
      }, 400);
    }

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return json({
        success: false,
        message: "Invalid application."
      }, 400);
    }

    // Spam honeypot.
    if (data.website) {
      return json({
        success: true,
        message: "Application received."
      });
    }

    // Verify Turnstile before writing to the database.
    const token = clean(data.turnstile_token, 2048);
    const ip = request.headers.get("CF-Connecting-IP");

    const verified = await verifyTurnstile(
      token,
      env.TURNSTILE_SECRET_KEY,
      ip
    );

    if (!verified) {
      return json({
        success: false,
        message: "Security verification failed. Please try again."
      }, 403);
    }

    const fullName = clean(data.full_name, 100);
    const email = clean(data.email, 254).toLowerCase();
    const whatsapp = clean(data.whatsapp, 30);
    const country = clean(data.country, 100);
    const experience = clean(data.trading_experience, 30);
    const goals = clean(data.mentorship_goals, 2000);
    const investment = clean(data.investment_range, 30);

    if (fullName.length < 2) {
      return json({
        success: false,
        message: "Please enter your full name."
      }, 400);
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return json({
        success: false,
        message: "Please enter a valid email address."
      }, 400);
    }

    if (!/^\+?[0-9 ()-]{7,30}$/.test(whatsapp)) {
      return json({
        success: false,
        message: "Please enter a valid WhatsApp number."
      }, 400);
    }

    if (!EXPERIENCE.includes(experience)) {
      return json({
        success: false,
        message: "Please select your trading experience."
      }, 400);
    }

    if (goals.length < 20) {
      return json({
        success: false,
        message: "Please describe your goals in more detail."
      }, 400);
    }

    if (!INVESTMENT.includes(investment)) {
      return json({
        success: false,
        message: "Please select an investment range."
      }, 400);
    }

    if (data.consent !== true) {
      return json({
        success: false,
        message: "Please agree to the privacy notice."
      }, 400);
    }

    await env.DB.prepare(`
      INSERT INTO applications (
        full_name,
        email,
        whatsapp,
        country,
        trading_experience,
        mentorship_goals,
        investment_range,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, 'new')
    `)
      .bind(
        fullName,
        email,
        whatsapp,
        country,
        experience,
        goals,
        investment
      )
      .run();

    return json({
      success: true,
      message:
        "Your application has been received. " +
        "Our team will review your details."
    }, 201);

  } catch (error) {
    console.error("Application API error:", error);

    return json({
      success: false,
      message: "Unable to process your application right now."
    }, 500);
  }
}

export function onRequestGet() {
  return json({
    success: false,
    message: "Method not allowed."
  }, 405);
}
