import { Badge } from "@/components/ui/badge";
import { 
  FileTextIcon,
  UserIcon,
  CreditCardIcon,
  XCircleIcon,
  AlertTriangleIcon,
  CopyrightIcon,
  ShieldAlertIcon,
  BanIcon,
  MailIcon,
  CheckCircleIcon
} from "lucide-react";

const termsSections = [
  {
    icon: CheckCircleIcon,
    title: "Acceptance of Terms",
    content: [
      "By accessing and using Fasticket, you accept and agree to be bound by these Terms of Service.",
      "If you do not agree to these terms, you must not use our services.",
      "We reserve the right to modify these terms at any time, and such modifications will be effective immediately upon posting.",
      "Your continued use of the service after any changes constitutes your acceptance of the new terms.",
      "It is your responsibility to review these terms periodically for updates."
    ],
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: UserIcon,
    title: "User Accounts",
    content: [
      "You must create an account to book tickets and access certain features of our platform.",
      "You are responsible for maintaining the confidentiality of your account credentials.",
      "You agree to provide accurate, current, and complete information during registration.",
      "You are responsible for all activities that occur under your account.",
      "You must notify us immediately of any unauthorized use of your account."
    ],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: CreditCardIcon,
    title: "Ticket Booking and Payments",
    content: [
      "All ticket prices are displayed in the currency specified by the event organizer.",
      "Payment must be completed at the time of booking to secure your tickets.",
      "We accept various payment methods as displayed during checkout.",
      "All sales are final unless otherwise stated in the event's cancellation policy.",
      "You will receive a confirmation email with your ticket details after successful payment."
    ],
    gradient: "from-green-500 to-emerald-500"
  },
  {
    icon: XCircleIcon,
    title: "Cancellations and Refunds",
    content: [
      "Cancellation and refund policies vary by event and are set by the event organizer.",
      "Refund requests must be submitted through your account or by contacting support.",
      "Processing fees may apply to refunds as specified in the event's terms.",
      "If an event is cancelled by the organizer, you will be entitled to a full refund.",
      "We are not responsible for events cancelled due to circumstances beyond our control."
    ],
    gradient: "from-orange-500 to-red-500"
  },
  {
    icon: BanIcon,
    title: "Prohibited Activities",
    content: [
      "You may not use our service for any illegal or unauthorized purpose.",
      "You may not attempt to gain unauthorized access to any part of the platform.",
      "You may not interfere with or disrupt the service or servers connected to the service.",
      "You may not use automated systems to scrape, crawl, or extract data from our platform.",
      "You may not resell tickets in violation of applicable laws or event terms."
    ],
    gradient: "from-red-500 to-rose-500"
  },
  {
    icon: CopyrightIcon,
    title: "Intellectual Property",
    content: [
      "All content on Fasticket, including logos, text, graphics, and software, is our property or licensed to us.",
      "You may not reproduce, distribute, or create derivative works without our written permission.",
      "Event organizers retain ownership of their event content and materials.",
      "You grant us a license to use any content you post on our platform for service-related purposes.",
      "Respect for intellectual property rights is essential to maintaining our platform."
    ],
    gradient: "from-indigo-500 to-purple-500"
  },
  {
    icon: ShieldAlertIcon,
    title: "Limitation of Liability",
    content: [
      "Fasticket acts as a platform connecting event organizers with attendees.",
      "We are not responsible for the quality, safety, or legality of events listed on our platform.",
      "Our liability is limited to the amount you paid for tickets through our service.",
      "We are not liable for any indirect, incidental, or consequential damages.",
      "You agree to use our service at your own risk."
    ],
    gradient: "from-amber-500 to-orange-500"
  },
  {
    icon: AlertTriangleIcon,
    title: "Service Availability",
    content: [
      "We strive to provide reliable service but do not guarantee uninterrupted access.",
      "We may perform maintenance that temporarily affects service availability.",
      "We are not liable for any loss or damage resulting from service interruptions.",
      "We reserve the right to modify or discontinue features at any time.",
      "We will make reasonable efforts to notify users of significant service changes."
    ],
    gradient: "from-teal-500 to-cyan-500"
  }
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 dark:from-blue-950/20 dark:via-cyan-950/20 dark:to-purple-950/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
              <FileTextIcon className="w-4 h-4 mr-2" />
              Legal Terms
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-purple-600 bg-clip-text text-transparent">
              Terms of Service
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Please read these terms carefully before using our event booking platform and services.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-card border rounded-xl p-8 md:p-12 mb-16">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                <FileTextIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Welcome to Fasticket. These Terms of Service ("Terms") govern your access to and use of our 
                  event booking platform, website, and related services (collectively, the "Service"). 
                  By accessing or using our Service, you agree to be bound by these Terms.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  If you are using the Service on behalf of an organization, you represent that you have the 
                  authority to bind that organization to these Terms. In that case, "you" and "your" will refer 
                  to that organization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {termsSections.map((section, index) => {
              const IconComponent = section.icon;
              return (
                <div key={index} className="bg-card border rounded-xl p-6 md:p-8 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${section.gradient} flex items-center justify-center flex-shrink-0`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-4">{section.title}</h3>
                      <ul className="space-y-3">
                        {section.content.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-3">
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${section.gradient} mt-2 flex-shrink-0`}></div>
                            <p className="text-muted-foreground text-sm leading-relaxed">{item}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Information Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-card border rounded-xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Additional Terms</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Termination</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to terminate or suspend your account and access to the Service immediately, 
                  without prior notice or liability, for any reason, including if you breach these Terms. Upon 
                  termination, your right to use the Service will cease immediately.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Governing Law</h3>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of the jurisdiction 
                  in which Fasticket operates, without regard to its conflict of law provisions. Any disputes 
                  arising from these Terms or your use of the Service shall be resolved in the appropriate courts 
                  of that jurisdiction.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Changes to Terms</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify or replace these Terms at any time. If a revision is material, 
                  we will provide at least 30 days notice prior to any new terms taking effect. What constitutes 
                  a material change will be determined at our sole discretion. Your continued use of the Service 
                  after any changes constitutes acceptance of the new Terms.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Severability</h3>
                <p className="text-muted-foreground leading-relaxed">
                  If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining 
                  provisions of these Terms will remain in effect. These Terms constitute the entire agreement 
                  between us regarding our Service and supersede any prior agreements.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Event Organizer Responsibilities</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Event organizers using our platform are responsible for the accuracy of event information, 
                  compliance with applicable laws, and fulfillment of their obligations to attendees. Fasticket 
                  is not responsible for disputes between organizers and attendees, though we may assist in 
                  facilitating resolution.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Force Majeure</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We shall not be liable for any failure or delay in performance under these Terms which is due 
                  to circumstances beyond our reasonable control, including natural disasters, war, terrorism, 
                  pandemics, or other events of force majeure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-2xl p-8 md:p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6">
              <MailIcon className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Questions About Our Terms?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              If you have any questions about these Terms of Service, please contact us and we'll be happy to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-colors font-medium"
              >
                Contact Us
              </a>
              <a 
                href="mailto:legal@fasticket.com" 
                className="inline-flex items-center justify-center px-6 py-3 bg-card border rounded-lg hover:bg-accent transition-colors font-medium"
              >
                legal@fasticket.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


