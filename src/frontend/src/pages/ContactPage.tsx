import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !subject || !message) {
      setError("Please fill in all fields.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSubmitted(false);
    setError("");
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section className="gradient-hero py-12 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl font-bold text-foreground mb-3">
            Contact Us
          </h1>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            Have a question or suggestion? We'd love to hear from you. Reach out
            and we'll respond as quickly as possible.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-foreground mb-5">
              Get in Touch
            </h2>

            {[
              {
                icon: Mail,
                label: "Email",
                value: "support@doubtsolver.edu",
                sub: "We reply within 24 hours",
                color:
                  "text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/40",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+91 98765 43210",
                sub: "Mon-Fri, 9AM to 6PM IST",
                color:
                  "text-emerald-600 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/40",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Bangalore, Karnataka",
                sub: "India",
                color:
                  "text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/40",
              },
            ].map((info) => (
              <Card key={info.label} className="border shadow-xs">
                <CardContent className="p-4 flex items-start gap-3">
                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${info.color}`}
                  >
                    <info.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-sm text-foreground">
                      {info.label}
                    </div>
                    <div className="font-body text-sm text-foreground mt-0.5">
                      {info.value}
                    </div>
                    <div className="font-body text-xs text-muted-foreground mt-0.5">
                      {info.sub}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Additional info */}
            <Card className="border bg-primary/5 border-primary/20 shadow-xs">
              <CardHeader className="pb-2 pt-4">
                <CardTitle className="font-display text-sm font-semibold text-primary">
                  Response Time
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 pb-4">
                <p className="font-body text-xs text-muted-foreground leading-relaxed">
                  We typically respond to all enquiries within 24 hours on
                  business days. For urgent technical issues, please mention
                  "URGENT" in your subject line.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border shadow-card">
              <CardHeader className="pb-4">
                <CardTitle className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                  <Send className="h-5 w-5 text-primary" />
                  Send a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <div
                    data-ocid="contact.success_state"
                    className="text-center py-12 animate-fade-in"
                  >
                    <div className="h-16 w-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-2">
                      Message Sent!
                    </h3>
                    <p className="font-body text-muted-foreground text-sm mb-6 max-w-sm mx-auto">
                      Thanks for reaching out, {name}! We'll get back to you at{" "}
                      <strong>{email}</strong> within 24 hours.
                    </p>
                    <Button
                      variant="outline"
                      onClick={handleReset}
                      className="font-body"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {error && (
                      <Alert variant="destructive" className="py-2">
                        <AlertDescription className="text-sm font-body">
                          {error}
                        </AlertDescription>
                      </Alert>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label
                          htmlFor="contact-name"
                          className="font-body text-sm"
                        >
                          Full Name
                        </Label>
                        <Input
                          id="contact-name"
                          type="text"
                          placeholder="Arjun Sharma"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          data-ocid="contact.name_input"
                          className="font-body"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="contact-email"
                          className="font-body text-sm"
                        >
                          Email Address
                        </Label>
                        <Input
                          id="contact-email"
                          type="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          data-ocid="contact.email_input"
                          className="font-body"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="contact-subject"
                        className="font-body text-sm"
                      >
                        Subject
                      </Label>
                      <Input
                        id="contact-subject"
                        type="text"
                        placeholder="e.g. Question about Mathematics category"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        data-ocid="contact.subject_input"
                        className="font-body"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="contact-message"
                        className="font-body text-sm"
                      >
                        Message
                      </Label>
                      <Textarea
                        id="contact-message"
                        placeholder="Write your message here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        data-ocid="contact.message_textarea"
                        className="font-body min-h-[140px] resize-none"
                        rows={5}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full font-body gap-2"
                      disabled={isSubmitting}
                      data-ocid="contact.submit_button"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
