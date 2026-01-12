import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Lock, Mail, Phone, Instagram, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RatingForm } from "@/components/RatingForm";
import { useRatings } from "@/hooks/useRatings";
import logo from "@/assets/logo-inspiranet.png";

const Index = () => {
  const { addRating } = useRatings();

  return (
    <div className="min-h-screen gradient-hero flex flex-col">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="InspiraNet Logo" className="h-10 w-auto" />
            <div>
              <h1 className="font-bold text-lg text-primary">InspiraNet</h1>
              <p className="text-xs text-muted-foreground">Cakrawala Cabinet</p>
            </div>
          </div>
          <Link to="/admin">
            <Button variant="ghost" size="sm" className="gap-2">
              <Lock className="w-4 h-4" />
              Admin
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          {/* Hero Section */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6"
            >
              <img src={logo} alt="InspiraNet" className="w-12 h-12" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">
              Penilaian Internal
            </h1>
            <p className="text-muted-foreground text-lg">
              InspiraNet Official – Cakrawala Cabinet Structure
            </p>
          </div>

          {/* Rating Card */}
          <Card className="shadow-elevated border-0">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl">Form Penilaian Anonim</CardTitle>
              <p className="text-sm text-muted-foreground">
                Berikan penilaian jujur untuk membantu peningkatan kualitas tim
              </p>
            </CardHeader>
            <CardContent>
              <RatingForm onSubmit={addRating} />
            </CardContent>
          </Card>

          {/* Footer Message */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center text-sm text-muted-foreground mt-8 px-4"
          >
            Data penilaian digunakan sebagai bahan evaluasi internal untuk
            meningkatkan kualitas InspiraNet.
          </motion.p>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t mt-auto">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Logo & Title */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src={logo} alt="InspiraNet Logo" className="h-12 w-auto" />
                <div>
                  <h3 className="font-bold text-primary text-lg">SNBT Inspiranet.Official</h3>
                  <p className="text-sm text-muted-foreground">Pendataan Member Aktif</p>
                </div>
              </div>
            </div>

            {/* Profil */}
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Profil</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Platform penilaian internal untuk evaluasi kinerja pengurus dan staff InspiraNet. 
                Mendukung transparansi dan peningkatan kualitas organisasi secara anonim.
              </p>
            </div>

            {/* Kontak */}
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Kontak</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <a href="mailto:inspiranetgacor1@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Mail className="w-4 h-4" />
                  inspiranetgacor1@gmail.com
                </a>
                <a href="tel:+6285773400298" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4" />
                  +62 857-7340-0298
                </a>
                <a href="https://instagram.com/Inspiranet.Official" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Instagram className="w-4 h-4" />
                  @Inspiranet.Official
                </a>
                <a href="https://inspiranet.netlify.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Globe className="w-4 h-4" />
                  inspiranet.netlify.app
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t mt-8 pt-6 text-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Inspiranet Official. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
