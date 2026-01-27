"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { loginMember } from "@/app/actions";
import { MdOutlineMail, MdOutlineLock } from "react-icons/md";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Link from "next/link";

const loginSchema = z.object({
  Correo: z.string().email("Ingresa un correo válido"),
  Password: z.string().min(1, "La contraseña es requerida"),
});

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const isJustRegistered = searchParams.get("registered");

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { Correo: "", Password: "" },
  });

  async function onSubmit(values: z.infer<typeof loginSchema>) {
    setIsLoading(true);
    setErrorMsg(null);
    const result = await loginMember(values);

    if (result.success) {
      // Aquí deberías guardar el JWT en cookies o usar NextAuth
      router.push("/dashboard");
    } else {
      setErrorMsg(result.error);
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950 p-4">
      <Card className="w-full max-w-md shadow-2xl border-slate-200 dark:border-zinc-800">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Bienvenido</CardTitle>
          <CardDescription>
            Inicia sesión para acceder a la fundación
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isJustRegistered && (
            <div className="mb-4 p-3 text-sm bg-green-100 text-green-700 rounded-lg text-center">
              ¡Registro exitoso! Ya puedes iniciar sesión.
            </div>
          )}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {errorMsg && (
                <div className="p-3 text-sm bg-red-100 text-red-600 rounded-lg">
                  {errorMsg}
                </div>
              )}

              <FormField
                control={form.control}
                name="Correo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Correo</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <MdOutlineMail className="absolute left-3 top-3 text-slate-400" />
                        <Input
                          className="pl-10"
                          placeholder="tu@correo.com"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="Password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contraseña</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <MdOutlineLock className="absolute left-3 top-3 text-slate-400" />
                        <Input
                          type="password"
                          className="pl-10"
                          placeholder="••••••••"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full bg-indigo-600 py-6"
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="animate-spin" /> : "Entrar"}
              </Button>
            </form>
          </Form>
          <p className="mt-6 text-center text-sm">
            ¿No eres miembro?{" "}
            <Link
              href="/register"
              className="text-indigo-600 font-bold underline"
            >
              Regístrate
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
