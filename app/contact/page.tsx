"use client";
import React, { useState } from "react";
import { 
  HiOutlineHeart, 
  HiOutlineUserGroup, 
  HiOutlineAcademicCap,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineCreditCard,
  HiCheck
} from "react-icons/hi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const donationAmounts = [
  { value: 20000, label: "$20.000" },
  { value: 50000, label: "$50.000" },
  { value: 100000, label: "$100.000" },
  { value: 200000, label: "$200.000" },
];

const impactItems = [
  {
    icon: <HiOutlineAcademicCap className="w-6 h-6" />,
    title: "Educacion",
    description: "Financias talleres educativos para jovenes en riesgo",
    amount: "$50.000",
  },
  {
    icon: <HiOutlineUserGroup className="w-6 h-6" />,
    title: "Comunidad",
    description: "Apoyas programas de integracion comunitaria",
    amount: "$100.000",
  },
  {
    icon: <HiOutlineHeart className="w-6 h-6" />,
    title: "Paz",
    description: "Contribuyes a iniciativas de construccion de paz",
    amount: "$200.000",
  },
];

const volunteerRoles = [
  {
    title: "Facilitador de Talleres",
    description: "Apoya la realizacion de talleres educativos en las comunidades.",
    commitment: "4-8 horas/semana",
  },
  {
    title: "Mentor Juvenil",
    description: "Guia y acompana a jovenes en su desarrollo personal y academico.",
    commitment: "2-4 horas/semana",
  },
  {
    title: "Apoyo Administrativo",
    description: "Colabora con tareas de gestion, comunicacion y logistica.",
    commitment: "Flexible",
  },
];

export default function ContactPage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(50000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"donar" | "voluntario" | "contacto">("donar");

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto" data-aos="fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
              Unetenos
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Tu apoyo transforma vidas
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              Cada contribucion, grande o pequena, nos acerca mas a construir comunidades de paz en Colombia.
            </p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="sticky top-16 z-40 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 py-2">
            {[
              { id: "donar", label: "Donar", icon: <HiOutlineHeart className="w-4 h-4" /> },
              { id: "voluntario", label: "Voluntariado", icon: <HiOutlineUserGroup className="w-4 h-4" /> },
              { id: "contacto", label: "Contacto", icon: <HiOutlineMail className="w-4 h-4" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      {activeTab === "donar" && (
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Left Column - Donation Form */}
              <div data-aos="fade-right">
                <Card className="border-2 border-primary/20 shadow-xl">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-2xl">Haz tu donacion</CardTitle>
                    <CardDescription>
                      Elige el monto que deseas aportar a nuestra causa
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Amount Selection */}
                    <div className="grid grid-cols-2 gap-3">
                      {donationAmounts.map((amount) => (
                        <button
                          key={amount.value}
                          onClick={() => {
                            setSelectedAmount(amount.value);
                            setCustomAmount("");
                          }}
                          className={`p-4 rounded-xl border-2 text-center font-semibold transition-all ${
                            selectedAmount === amount.value && !customAmount
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border hover:border-primary/50 text-foreground"
                          }`}
                        >
                          {amount.label}
                        </button>
                      ))}
                    </div>

                    {/* Custom Amount */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Otro monto (COP)
                      </label>
                      <Input
                        type="number"
                        placeholder="Ingresa un monto personalizado"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          if (e.target.value) {
                            setSelectedAmount(0);
                          }
                        }}
                        className="text-lg"
                      />
                    </div>

                    {/* Frequency */}
                    <div className="flex gap-3">
                      <button className="flex-1 p-3 rounded-xl border-2 border-primary bg-primary/10 text-primary font-semibold text-center">
                        Unica vez
                      </button>
                      <button className="flex-1 p-3 rounded-xl border-2 border-border text-foreground font-semibold text-center hover:border-primary/50 transition-colors">
                        Mensual
                      </button>
                    </div>

                    {/* Donor Info */}
                    <div className="space-y-4 pt-4 border-t border-border">
                      <h4 className="font-semibold text-foreground">Tus datos</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="Nombre" />
                        <Input placeholder="Apellido" />
                      </div>
                      <Input type="email" placeholder="Correo electronico" />
                      <Input type="tel" placeholder="Telefono (opcional)" />
                    </div>

                    {/* Submit Button */}
                    <Button 
                      size="lg" 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25"
                    >
                      <HiOutlineCreditCard className="w-5 h-5 mr-2" />
                      Donar {customAmount ? `$${parseInt(customAmount).toLocaleString()}` : `$${selectedAmount.toLocaleString()}`} COP
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      Tu donacion es 100% segura y los datos estan protegidos.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Impact Info */}
              <div className="space-y-8" data-aos="fade-left">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Tu impacto
                  </h3>
                  <p className="text-muted-foreground">
                    Cada peso que donas se destina directamente a programas que transforman comunidades.
                  </p>
                </div>

                <div className="space-y-4">
                  {impactItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                        {item.icon}
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold text-foreground">{item.title}</h4>
                          <span className="text-sm font-medium text-primary">{item.amount}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Trust Badges */}
                <div className="p-6 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="font-semibold text-foreground mb-4">Garantias de confianza</h4>
                  <div className="space-y-3">
                    {[
                      "Organizacion sin animo de lucro registrada",
                      "Informes de transparencia publicos",
                      "Pagos seguros con encriptacion SSL",
                      "Certificado de donacion disponible",
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <HiCheck className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Volunteer Section */}
      {activeTab === "voluntario" && (
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Left Column - Info */}
              <div data-aos="fade-right">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Unete como voluntario
                </h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  Tu tiempo y talento pueden marcar la diferencia en la vida de cientos de jovenes y familias en Colombia.
                </p>

                <div className="space-y-4">
                  {volunteerRoles.map((role, index) => (
                    <div
                      key={index}
                      className="p-5 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-foreground">{role.title}</h4>
                        <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">
                          {role.commitment}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{role.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column - Form */}
              <div data-aos="fade-left">
                <Card className="border-2 border-primary/20 shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-2xl">Formulario de voluntariado</CardTitle>
                    <CardDescription>
                      Cuentanos sobre ti y como te gustaria colaborar
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Input placeholder="Nombre" />
                      <Input placeholder="Apellido" />
                    </div>
                    <Input type="email" placeholder="Correo electronico" />
                    <Input type="tel" placeholder="Telefono" />
                    <Input placeholder="Ciudad" />
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Area de interes
                      </label>
                      <select className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring">
                        <option value="">Selecciona una opcion</option>
                        <option value="talleres">Facilitador de Talleres</option>
                        <option value="mentor">Mentor Juvenil</option>
                        <option value="admin">Apoyo Administrativo</option>
                        <option value="otro">Otro</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Cuentanos sobre ti
                      </label>
                      <textarea 
                        className="w-full min-h-[100px] rounded-lg border border-input bg-background px-3 py-2.5 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                        placeholder="Tu experiencia, motivacion y disponibilidad..."
                      />
                    </div>
                    <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      <HiOutlineUserGroup className="w-5 h-5 mr-2" />
                      Enviar solicitud
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {activeTab === "contacto" && (
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Left Column - Contact Info */}
              <div data-aos="fade-right">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Contactanos
                </h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  Estamos aqui para responder tus preguntas y escuchar tus propuestas.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <HiOutlineMail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Correo electronico</h4>
                      <p className="text-muted-foreground">contacto@funegsoy.org</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <HiOutlinePhone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Telefono</h4>
                      <p className="text-muted-foreground">+57 300 000 0000</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <HiOutlineLocationMarker className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Ubicacion</h4>
                      <p className="text-muted-foreground">Colombia</p>
                    </div>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-8 h-64 rounded-xl bg-secondary/50 border border-border flex items-center justify-center">
                  <p className="text-muted-foreground">Mapa de ubicacion</p>
                </div>
              </div>

              {/* Right Column - Contact Form */}
              <div data-aos="fade-left">
                <Card className="border-2 border-primary/20 shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-2xl">Enviar mensaje</CardTitle>
                    <CardDescription>
                      Te responderemos en el menor tiempo posible
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Input placeholder="Nombre" />
                      <Input placeholder="Apellido" />
                    </div>
                    <Input type="email" placeholder="Correo electronico" />
                    <Input placeholder="Asunto" />
                    <div>
                      <textarea 
                        className="w-full min-h-[150px] rounded-lg border border-input bg-background px-3 py-2.5 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                        placeholder="Escribe tu mensaje aqui..."
                      />
                    </div>
                    <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      <HiOutlineMail className="w-5 h-5 mr-2" />
                      Enviar mensaje
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
