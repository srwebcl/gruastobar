import type { APIRoute } from "astro";
import { business } from "../../data/business";

// Esta ruta se renderiza en el servidor (función serverless de Vercel),
// el resto del sitio permanece 100% estático para máximo performance.
export const prerender = false;

export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();

  // Honeypot: si el campo oculto viene lleno, es un bot. Respondemos "éxito" sin enviar nada.
  if (form.get("company")) {
    return redirect("/gracias?ok=1", 303);
  }

  const name = String(form.get("name") || "").trim();
  const phone = String(form.get("phone") || "").trim();
  const message = String(form.get("message") || "").trim();

  if (!name || !phone || !message) {
    return redirect("/?error=1#contacto", 303);
  }

  const accessKey = import.meta.env.WEB3FORMS_KEY;

  // Si no hay una clave de envío configurada, evita romper el flujo en desarrollo,
  // pero en producción DEBES configurar WEB3FORMS_KEY (ver README).
  if (!accessKey) {
    console.warn(
      "[contacto] WEB3FORMS_KEY no configurada — el mensaje no fue enviado por correo."
    );
    return redirect("/gracias?ok=1", 303);
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Nueva solicitud — ${business.name}`,
        from_name: business.name,
        to_email: business.email,
        name,
        phone,
        message,
      }),
    });

    if (!res.ok) throw new Error(`web3forms respondió ${res.status}`);

    return redirect("/gracias?ok=1", 303);
  } catch (err) {
    console.error("[contacto] Error enviando formulario:", err);
    return redirect("/?error=1#contacto", 303);
  }
};
