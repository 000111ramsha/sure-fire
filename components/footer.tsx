import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Shield, CheckCircle, Phone, Mail, MapPin, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-green-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-800 via-green-800 to-green-900 opacity-90"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]"></div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-2 space-y-3">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                SureFire: The heating system Stoke trusts without thinking.
              </h3>
              <p className="text-green-100 text-lg leading-relaxed">
                Fast, reliable heating repairs and installations across all ST postcodes. Gas Safe engineers you can
                trust.
              </p>
            </div>

            <div className="space-y-2">
              <h5 className="text-sm font-semibold text-green-200 uppercase tracking-wide">Certifications</h5>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-green-700 text-white border-green-600 hover:bg-green-600 transition-all duration-200 px-4 py-2">
                  <Shield className="w-4 h-4 mr-2" />
                  Gas Safe Registered
                </Badge>
                <Badge className="bg-green-700 text-white border-green-600 hover:bg-green-600 transition-all duration-200 px-4 py-2">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Public Liability Insured
                </Badge>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xl font-semibold mb-3 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-green-100 hover:text-white transition-colors duration-200 flex items-center group"
                >
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-green-100 hover:text-white transition-colors duration-200 flex items-center group"
                >
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-green-100 hover:text-white transition-colors duration-200 flex items-center group"
                >
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="text-green-100 hover:text-white transition-colors duration-200 flex items-center group"
                >
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Reviews
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  className="text-green-100 hover:text-white transition-colors duration-200 flex items-center group"
                >
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Book a Visit
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xl font-semibold mb-3 text-white">Get In Touch</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-4 p-3 rounded-lg bg-green-700/50 hover:bg-green-700/70 transition-colors duration-200">
                <MapPin className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">SureFire</p>
                  <p className="text-green-200 text-sm">[Address]</p>
                  <p className="text-green-200 text-sm">Stoke-on-Trent</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-lg bg-green-700/50 hover:bg-green-700/70 transition-colors duration-200">
                <Phone className="w-5 h-5 text-green-300" />
                <a
                  href="tel:01782XXXXXX"
                  className="text-green-200 hover:text-white transition-colors duration-200 font-medium"
                >
                  01782 XXX XXX
                </a>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-lg bg-green-700/50 hover:bg-green-700/70 transition-colors duration-200">
                <Mail className="w-5 h-5 text-green-300" />
                <a
                  href="mailto:bookings@surefire.co.uk"
                  className="text-green-200 hover:text-white transition-colors duration-200 font-medium text-sm"
                >
                  bookings@surefire.co.uk
                </a>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-lg bg-green-700/50">
                <Clock className="w-5 h-5 text-green-300" />
                <div>
                  <p className="text-white font-medium text-sm">7am–9pm daily</p>
                  <p className="text-green-200 text-xs">Emergency callouts available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-green-700/50" />

      <div className="container mx-auto px-4 py-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-col sm:flex-row gap-6 text-sm">
            <span className="text-green-200 font-medium">© SureFire 2025</span>
            <div className="flex gap-6">
              <a href="#" className="text-green-100 hover:text-white transition-colors duration-200 hover:underline">
                Privacy
              </a>
              <a href="#" className="text-green-100 hover:text-white transition-colors duration-200 hover:underline">
                Terms
              </a>
              <a href="#" className="text-green-100 hover:text-white transition-colors duration-200 hover:underline">
                Cookies
              </a>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-green-700/50">
          <div className="bg-green-700/30 rounded-lg p-4">
            <p className="text-sm text-green-100 leading-relaxed">
              <span className="font-medium text-white">Important:</span> SureFire acts as booking agent for Gas Safe
              engineers. Deposits credited to total; refunds issued if unassigned within 2 hours. Urgent repairs may
              waive the 14-day cooling-off period once work begins.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
