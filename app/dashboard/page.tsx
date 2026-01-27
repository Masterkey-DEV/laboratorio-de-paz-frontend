import React from "react";
import {
  FaUserCircle,
  FaEnvelope,
  FaMapMarkerAlt,
  FaTwitter,
  FaGithub,
  FaEdit,
} from "react-icons/fa";
import { MdOutlineWork } from "react-icons/md";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function ProfileDashboard() {
  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header / Banner de Perfil */}
      <Card className="overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600" />
        <CardHeader className="relative flex flex-row items-end gap-5 -mt-12 px-6">
          <Avatar className="w-24 h-24 border-4 border-background">
            <AvatarImage src="https://github.com/shadcn.png" alt="User" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 pb-1">
            <CardTitle className="text-2xl font-bold">John Doe</CardTitle>
            <CardDescription className="text-sm font-medium">
              Fullstack Developer & UI Enthusiast
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" className="mb-1">
            <FaEdit className="mr-2" /> Editar Perfil
          </Button>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Columna Izquierda: Información de Contacto */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Información</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <FaEnvelope className="text-primary" />
                <span>john.doe@example.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MdOutlineWork className="text-primary" />
                <span>Freelance / Remoto</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <FaMapMarkerAlt className="text-primary" />
                <span>Madrid, España</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Redes Sociales</CardTitle>
            </CardHeader>
            <CardContent className="flex gap-4">
              <Button variant="ghost" size="icon">
                <FaGithub className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-blue-400">
                <FaTwitter className="h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Columna Derecha: Bio y Skills */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Biografía</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Apasionado por crear interfaces de usuario limpias y escalables.
                Llevo más de 5 años trabajando con el ecosistema de React y
                Next.js. Me encanta el open source y compartir conocimiento con
                la comunidad.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Habilidades</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge variant="secondary">Next.js</Badge>
              <Badge variant="secondary">TypeScript</Badge>
              <Badge variant="secondary">Tailwind CSS</Badge>
              <Badge variant="secondary">Node.js</Badge>
              <Badge variant="secondary">Prisma</Badge>
              <Badge variant="secondary">PostgreSQL</Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
