"use server";

const STRAPI_BASE_URL = "http://localhost:4000";

export async function getProgramas() {
  try {
    const response = await fetch(
      `${STRAPI_BASE_URL}/api/programas?populate=*`,
      {
        // Opcional: Revalidación para mantener datos frescos
        // next: { revalidate: 3600 },

        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Error al obtener los programas de Strapi");
    }

    const json = await response.json();
    return { success: true, data: json.data };
  } catch (error) {
    console.error("Fetch error:", error);
    return { success: false, error: "No se pudo conectar con el servidor" };
  }
}

export async function registerMember(formData: any) {
  try {
    const payload = {
      username: formData.Correo,
      email: formData.Correo,
      password: formData.Password,
    };

    const response = await fetch(`${STRAPI_BASE_URL}/api/auth/local/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      // Esto imprimirá en tu terminal el motivo real si falla (ej. "Email already taken")
      console.error("Error de Strapi:", JSON.stringify(data.error, null, 2));
      throw new Error(data.error?.message || "Error al registrar en Strapi");
    }

    const jwt = data.jwt;
    const userId = data.user.id;

    const profileResponse = await fetch(`${STRAPI_BASE_URL}/api/profiles`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
      body: JSON.stringify({
        data: {
          nombre: formData.Nombre,
          apellido: formData.Apellido,
          fecha_nacimiento: formData.FechaDeNacimiento,
          frase: formData.Frase,
          // NOMBRE EXACTO SACADO DE TU SCHEMA.JSON (Línea 30)
          "users-permissions.user": userId,
          // IMPORTANTE: Tu schema tiene draftAndPublish activo (Línea 10)
          publishedAt: new Date(),
        },
      }),
    });
    if (!profileResponse.ok) {
      const profileError = await profileResponse.json();
      console.error("Error al crear el perfil:", profileError);
      // Opcional: Podrías borrar el usuario creado aquí si quieres consistencia total
      throw new Error(
        "Usuario creado, pero hubo un problema con los datos adicionales."
      );
    }

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function loginMember(credentials: any) {
  try {
    const response = await fetch(`${STRAPI_BASE_URL}/api/auth/local`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        identifier: credentials.Correo, // Strapi usa 'identifier' para email/username
        password: credentials.Password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Credenciales incorrectas");
    }

    // Aquí recibes el JWT y los datos del usuario
    return { success: true, jwt: data.jwt, user: data.user };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
