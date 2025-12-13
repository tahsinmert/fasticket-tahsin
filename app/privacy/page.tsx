import { Badge } from "@/components/ui/badge";
import { 
  ShieldCheckIcon,
  LockIcon,
  EyeIcon,
  FileTextIcon,
  UserCheckIcon,
  DatabaseIcon,
  CookieIcon,
  MailIcon
} from "lucide-react";

const privacySections = [
  {
    icon: DatabaseIcon,
    title: "Information We Collect",
    content: [
      "We collect information that you provide directly to us, such as when you create an account, book tickets, or contact us.",
      "This includes your name, email address, phone number, payment information, and any other information you choose to provide.",
      "We also automatically collect certain information about your device and how you interact with our services, including IP address, browser type, and usage patterns."
    ],
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: EyeIcon,
    title: "How We Use Your Information",
    content: [
      "To provide, maintain, and improve our services and event booking platform.",
      "To process your ticket bookings and send you confirmations and updates.",
      "To communicate with you about events, promotions, and important service updates.",
      "To personalize your experience and show you relevant events and content.",
      "To detect, prevent, and address technical issues and security threats."
    ],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: LockIcon,
    title: "Data Security",
    content: [
      "We implement industry-standard security measures to protect your personal information.",
      "All data is encrypted in transit using SSL/TLS protocols.",
      "We use secure payment processors and never store your full payment card details.",
      "Access to your personal information is restricted to authorized personnel only.",
      "We regularly review and update our security practices to ensure the highest level of protection."
    ],
    gradient: "from-green-500 to-emerald-500"
  },
  {
    icon: UserCheckIcon,
    title: "Your Rights",
    content: [
      "You have the right to access, update, or delete your personal information at any time.",
      "You can opt-out of marketing communications by clicking the unsubscribe link in our emails.",
      "You can request a copy of your data or request data deletion by contacting us.",
      "You can manage your privacy preferences through your account settings.",
      "We respect your privacy choices and will honor your requests promptly."
    ],
    gradient: "from-orange-500 to-red-500"
  },
  {
    icon: CookieIcon,
    title: "Cookies and Tracking",
    content: [
      "We use cookies and similar tracking technologies to enhance your experience.",
      "Cookies help us remember your preferences and improve site functionality.",
      "You can control cookie preferences through your browser settings.",
      "Some features may not work properly if cookies are disabled.",
      "We use analytics tools to understand how users interact with our platform."
    ],
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: ShieldCheckIcon,
    title: "Third-Party Services",
    content: [
      "We may share information with trusted third-party service providers who assist us in operating our platform.",
      "This includes payment processors, email service providers, and analytics services.",
      "All third-party partners are required to maintain the confidentiality of your information.",
      "We do not sell your personal information to third parties for marketing purposes.",
      "We may share aggregated, anonymized data for analytics and research purposes."
    ],
    gradient: "from-indigo-500 to-purple-500"
  }
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
              <ShieldCheckIcon className="w-4 h-4 mr-2" />
              Privacy & Security
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Privacy Policy
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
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
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                <FileTextIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  At Fasticket, we are committed to protecting your privacy and ensuring the security of your personal information. 
                  This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you use our 
                  event booking platform and services.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  By using our services, you agree to the collection and use of information in accordance with this policy. 
                  If you do not agree with our policies and practices, please do not use our services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {privacySections.map((section, index) => {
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
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Additional Information</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Children's Privacy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our services are not intended for individuals under the age of 18. We do not knowingly collect 
                  personal information from children. If you believe we have collected information from a child, 
                  please contact us immediately.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">International Users</h3>
                <p className="text-muted-foreground leading-relaxed">
                  If you are accessing our services from outside the United States, please note that your information 
                  may be transferred to, stored, and processed in the United States. By using our services, you 
                  consent to the transfer of your information to our facilities.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Changes to This Policy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
                  the new Privacy Policy on this page and updating the "Last updated" date. You are advised to review 
                  this Privacy Policy periodically for any changes.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Data Retention</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We retain your personal information for as long as necessary to provide our services and fulfill 
                  the purposes outlined in this policy, unless a longer retention period is required or permitted by law. 
                  When we no longer need your information, we will securely delete or anonymize it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 rounded-2xl p-8 md:p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mx-auto mb-6">
              <MailIcon className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Questions About Privacy?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              If you have any questions about this Privacy Policy or our data practices, please don't hesitate to contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-colors font-medium"
              >
                Contact Us
              </a>
              <a 
                href="mailto:privacy@fasticket.com" 
                className="inline-flex items-center justify-center px-6 py-3 bg-card border rounded-lg hover:bg-accent transition-colors font-medium"
              >
                privacy@fasticket.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


