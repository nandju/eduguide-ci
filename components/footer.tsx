"use client"

import { ArrowRight, Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import { useState } from "react"

export function Footer() {
  const [email, setEmail] = useState("")

  return (
    <footer className="bg-background text-foreground py-16 px-6 md:px-12 lg:px-20 border-t border-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Branding Section */}
          <div className="lg:col-span-1">
            {/* LOGO */}
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/assets/images/logo_1.png" 
                alt="Venus Finance Logo"
                className="w-10 h-10 object-contain"
              />
              <span className="text-2xl font-bold">Venus Finance</span>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Venus Finance, la plateforme de tontines digitales simple, sécurisée et accessible à tous.
            </p>

            {/* CTA */}
            <button className="w-full mb-8 bg-foreground text-background rounded-full px-6 py-3 font-semibold flex items-center justify-between hover:bg-foreground/90 transition-colors duration-200">
              OUVRIR UN COMPTE
              <ArrowRight size={20} />
            </button>

            {/* Socials */}
            <div className="space-y-3">
              <p className="text-sm font-semibold">Suivez-nous</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-foreground/70 transition-colors"><Facebook size={20} /></a>
                <a href="#" className="hover:text-foreground/70 transition-colors"><Twitter size={20} /></a>
                <a href="#" className="hover:text-foreground/70 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="hover:text-foreground/70 transition-colors"><Linkedin size={20} /></a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6">Menu</h3>
            <ul className="space-y-3">
              {["Accueil", "Fonctionnalités", "À propos", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <a className="text-muted-foreground hover:text-foreground transition-colors text-sm" href="#">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6">Support</h3>
            <ul className="space-y-3">
              {["FAQ", "Conditions d’utilisation", "Confidentialité", "Assistance"].map((item) => (
                <li key={item}>
                  <a className="text-muted-foreground hover:text-foreground transition-colors text-sm" href="#">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="bg-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-2">Restez informé !</h3>
            <p className="text-muted-foreground text-sm mb-6">
              Recevez les nouveautés et mises à jour de Venus Finance.
            </p>

            <div className="space-y-3">
              <input
                type="email"
                placeholder="Votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-background border border-border rounded-full px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 transition-all"
              />
              <button className="w-full bg-foreground text-background rounded-full px-4 py-3 font-semibold hover:bg-foreground/90 transition-colors duration-200 text-sm">
                S’ABONNER
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 Venus Finance — Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
