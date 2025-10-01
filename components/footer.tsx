import { Leaf, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="h-6 w-6" />
              <span className="font-playfair text-2xl font-bold">Kaya Kauma</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              A sacred sanctuary where tradition meets conservation, preserving the wisdom of the Mijikenda people for
              future generations.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Acknowledgments</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Kaya Kauma Community Elders</li>
              <li>Mijikenda Cultural Heritage</li>
              <li>National Museums of Kenya</li>
              <li>UNESCO World Heritage</li>
              <li>Local Conservation Partners</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Follow our journey of conservation and cultural preservation.
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © 2025 Kaya Kauma Sacred Forest. All rights reserved. Built with respect for tradition and nature.
          </p>
        </div>
      </div>
    </footer>
  )
}
