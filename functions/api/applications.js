
/*
 * NITISHFX — PRIVATE MENTORSHIP APPLICATION API
 * Cloudflare Pages Functions + D1
 *
 * Endpoint: POST /api/applications
 * Database binding: DB
 */

const MAX_BODY_SIZE = 12_000;

const ALLOWED_EXPERIENCE = [
  "beginner",
  "1-3",
  "3-5",
  "5+"
];

const ALLOWED_INVESTMENT = [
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
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    if (!env.DB) {
      console.error("D1 database binding missing");

      return json({
        success: false,
        message: "Service temporarily unavailable."
      }, 503);
    }

    // Only accept same-origin browser submissions.
    const origin = request.headers.get("Origin");

    if (origin && origin !== new URL(request.url).origin) {
      return json({
        success: false,
        message: "Invalid request origin."
      }, 403);
    }

    const contentType =
      request.headers.get("Content-Type") || "";

    if (!contentType.toLowerCase().includes("application/json")) {
      return json({
        success: false,
        message: "JSON content type required."
      }, 415);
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

    // Honeypot field: legitimate visitors leave it empty.
    if (data.website) {
      return json({
        success: true,
        message: "Application received."
      });
    }

    const fullName = clean(data.full_name, 100);
    const email = clean(data.email, 254).toLowerCase();
    const whatsapp = clean(data.whatsapp, 30);
    const country = clean(data.country, 100);

    const experience = clean(
      data.trading_experience,
      30
    );

    const goals = clean(
      data.mentorship_goals,
      2000
    );

    const investment = clean(
      data.investment_range,
      30
    );

    const consent = data.consent === true;

    // Validate required fields.
    if (fullName.length < 2) {
      return json({
        success: false,
        message: "Please enter your full name."
      }, 400);
    }

    if (!validEmail(email)) {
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

    if (!ALLOWED_EXPERIENCE.includes(experience)) {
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

    if (!ALLOWED_INVESTMENT.includes(investment)) {
      return json({
        success: false,
        message: "Please select an investment range."
      }, 400);
    }

    if (!consent) {
      return json({
        success: false,
        message: "Please agree to the application privacy notice."
      }, 400);
    }

    // Parameterized SQL prevents SQL injection.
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
    console.error(
      "Application submission failed:",
      error
    );

    return json({
      success: false,
      message:
        "Unable to submit your application. " +
        "Please try again later."
    }, 500);
  }
}

// Disable other HTTP methods.
export function onRequestGet() {
  return json({
    success: false,
    message: "Method not allowed."
  }, 405);
}
