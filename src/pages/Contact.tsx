import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Phone, MapPin, Clock, Instagram, Youtube, MessageCircle, X, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/social";

// Salon images
import salonStorefront from "@/assets/salon/storefront.webp";
import salonInterior1 from "@/assets/salon/interior-1.webp";
import salonInterior2 from "@/assets/salon/interior-2.webp";
import salonInterior3 from "@/assets/salon/interior-3.webp";
import salonInterior4 from "@/assets/salon/interior-4.webp";

const salonImages = [
  { src: salonStorefront, alt: "Priyanka Makeover entrance in Sector 1B, Gurgaon" },
  { src: salonInterior1, alt: "Styling station inside Priyanka Makeover" },
  { src: salonInterior2, alt: "Beauty products and tools at Priyanka Makeover" },
  { src: salonInterior3, alt: "Beauty treatment area at Priyanka Makeover in Gurgaon" },
  { src: salonInterior4, alt: "Waiting area at Priyanka Makeover salon" },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    services: [] as string[],
    date: "",
    time: "",
    otherService: "",
  });
  // phone validation state (must be exactly 10 digits)
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const isPhoneValid = /^\d{10}$/.test(formData.phone);
  // time validation state (must be between 09:00 and 18:00)
  const MIN_TIME = "09:00";
  const MAX_TIME = "18:00";
  const [timeError, setTimeError] = useState<string | null>(null);
  const isTimeValid = formData.time >= MIN_TIME && formData.time <= MAX_TIME;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement | null>(null);

  // scroll-to-booking refs
  const bookingRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#book-appointment' && bookingRef.current) {
      bookingRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // focus first input inside booking form for convenience
      const firstInput = bookingRef.current.querySelector('input');
      if (firstInput) (firstInput as HTMLInputElement).focus();
    }
  }, [location]);

  // Close services dropdown on outside click or Escape
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setServicesOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % salonImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + salonImages.length) % salonImages.length);
  };

  const services = [
    "Bridal Makeup",
    "Party Makeup",
    "Engagement Makeup",
    "Facial",
    "Cleanup",
    "D-Tan",
    "Bleach",
    "Hair Cut",
    "Hair Colouring",
    "Hair Spa",
    "Keratin Treatment",
    "Smoothening",
    "Waxing",
    "Manicure",
    "Pedicure",
    "Nail Art",
    "Threading",
    "Home Service",
    "Other",
  ];

  const toggleService = (service: string) => {
    setFormData((prev) => {
      const has = prev.services.includes(service);
      const services = has ? prev.services.filter((s) => s !== service) : [...prev.services, service];
      return {
        ...prev,
        services,
        otherService: has && service === "Other" ? "" : prev.otherService,
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(formData.phone)) {
      setPhoneError('Phone number must be exactly 10 digits');
      return;
    }
    if (formData.time < MIN_TIME || formData.time > MAX_TIME) {
      setTimeError('Please select a time between 9:00 AM and 6:00 PM');
      return;
    }
    let selectedServices = "Not specified";
    if (formData.services.length > 0) {
      const list = formData.services.map((s) => (s === "Other" ? (formData.otherService || "Other") : s));
      selectedServices = list.join(", ");
    }

    const message = `Hi! I would like to book an appointment at Priyanka Makeover.

Name: ${formData.name}
Phone: ${formData.phone}
Services: ${selectedServices}
Preferred Date: ${formData.date}
Preferred Time: ${formData.time}

Please confirm my booking. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919650061103?text=${encodedMessage}`, "_blank");
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-secondary via-background to-accent/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground">
              Book your appointment or visit us at our salon in Gurgaon
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold text-primary mb-6">
                  Get In Touch
                </h2>
                <p className="text-muted-foreground mb-8">
                  We'd love to hear from you! Whether you want to book an appointment or have a question about our services, feel free to reach out.
                </p>
              </div>

              <div className="space-y-6">
                {/* Phone */}
                <Card>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                      <a href="tel:9650061103" className="text-muted-foreground hover:text-primary transition-colors block">
                        +91 96500 61103
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Address */}
                <Card>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Address</h3>
                      <a href="https://www.google.com/maps/dir/?api=1&destination=Computer%20Gali%2C%20near%20NSG%20Campus%2C%20Sector%201B%2C%20Manesar%2C%20Gurugram%2C%20Haryana%20122051" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        <strong className="block text-foreground">Priyanka Makeover</strong>
                        Computer Gali, near NSG Campus, Sector 1B, Manesar, Gurugram, Haryana 122051
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Hours */}
                <Card>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Working Hours</h3>
                      <p className="text-muted-foreground">
                        Monday - Sunday<br />
                        10:00 AM - 8:00 PM
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Instagram */}
                <Card>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Instagram className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground mb-1">Instagram</h3>
                      {SOCIAL_LINKS.instagram.map((item) => (
                        <a
                          key={item.id}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={item.ariaLabel}
                          className="text-muted-foreground hover:text-primary transition-colors block break-all sm:break-words"
                        >
                          {item.handle}
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* YouTube */}
                <Card>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Youtube className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground mb-1">YouTube</h3>
                      <a
                        href={SOCIAL_LINKS.youtube.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={SOCIAL_LINKS.youtube.ariaLabel}
                        className="text-muted-foreground hover:text-primary transition-colors block break-words"
                      >
                        {SOCIAL_LINKS.youtube.displayName}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Booking Form */}
            <div ref={bookingRef} id="book-appointment">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-primary">Book an Appointment</CardTitle>
                  <CardDescription>
                    Fill in your details and we'll confirm your booking via WhatsApp
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="Enter your 10-digit phone number"
                        aria-invalid={!!phoneError}
                        title="Enter exactly 10 digits, e.g. 9876543210"
                        value={formData.phone}
                        onChange={(e) => {
                          const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                          setFormData({ ...formData, phone: digits });
                          if (digits.length === 10) {
                            setPhoneError(null);
                          } else {
                            setPhoneError('Phone number must be exactly 10 digits');
                          }
                        }}
                        onBlur={() => {
                          if (!/^\d{10}$/.test(formData.phone)) {
                            setPhoneError('Phone number must be exactly 10 digits');
                          } else {
                            setPhoneError(null);
                          }
                        }}
                        required
                      />
                      {phoneError && (
                        <p className="text-sm text-destructive mt-1">{phoneError}</p>
                      )}
                    </div>

                    <div className="space-y-2 relative" ref={servicesRef}>
                      <Label htmlFor="services">Select Services</Label>

                      <button
                        type="button"
                        id="services"
                        aria-haspopup="listbox"
                        aria-expanded={servicesOpen}
                        onClick={() => setServicesOpen((s) => !s)}
                        className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none"
                      >
                        <div className="flex-1 min-w-0 flex items-center gap-2 flex-wrap">
                          {formData.services.length === 0 ? (
                            <span className="text-muted-foreground">Select services</span>
                          ) : (
                            formData.services.map((s) => (
                              <span key={s} className="inline-flex items-center gap-2 px-2 py-1 rounded bg-muted text-muted-foreground text-xs">
                                <span className="truncate max-w-[10rem]">{s}</span>
                                <button
                                  type="button"
                                  aria-label={`Remove ${s}`}
                                  onClick={(e) => { e.stopPropagation(); toggleService(s); }}
                                  className="inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-muted/50"
                                >
                                  ×
                                </button>
                              </span>
                            ))
                          )}
                        </div>
                        <ChevronDown className={`ml-3 h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                      </button>

                      <div
                        role="listbox"
                        aria-multiselectable
                        className={`absolute left-0 right-0 z-50 mt-1 rounded-md border border-border bg-background shadow-lg ${servicesOpen ? '' : 'hidden'}`}
                      >
                        <div className="max-h-40 overflow-auto p-2">
                          {services.map((service) => (
                            <label key={service} className="flex items-center space-x-2 p-2 rounded hover:bg-accent cursor-pointer">
                              <Checkbox
                                id={`contact-${service}`}
                                checked={formData.services.includes(service)}
                                onCheckedChange={() => toggleService(service)}
                              />
                              <span className="text-sm">{service}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      {formData.services.includes("Other") && (
                        <div className="mt-2">
                          <Input
                            id="other-service"
                            placeholder="Describe the other service (e.g., Normal Makeup)"
                            value={formData.otherService}
                            onChange={(e) => setFormData({ ...formData, otherService: e.target.value })}
                          />
                        </div>
                      )}

                      {formData.services.length > 0 && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Selected: {formData.services.map((s) => (s === "Other" ? (formData.otherService || "Other") : s)).join(", ")}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="date">Preferred Date</Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="time">Preferred Time</Label>
                        <Input
                          id="time"
                          type="time"
                          min={MIN_TIME}
                          max={MAX_TIME}
                          aria-invalid={!!timeError}
                          value={formData.time}
                          onChange={(e) => {
                            const value = e.target.value;
                            setFormData({ ...formData, time: value });
                            if (!value || (value >= MIN_TIME && value <= MAX_TIME)) {
                              setTimeError(null);
                            } else {
                              setTimeError('Please select a time between 9:00 AM and 6:00 PM');
                            }
                          }}
                          required
                        />
                        {timeError ? (
                          <p className="text-sm text-destructive mt-1">{timeError}</p>
                        ) : (
                          <p className="text-xs text-muted-foreground">Available: 9:00 AM – 6:00 PM</p>
                        )}
                      </div>
                    </div>

                    <Button type="submit" className={`w-full ${!isPhoneValid || !isTimeValid ? 'opacity-50 cursor-not-allowed' : ''}`} size="lg" disabled={!isPhoneValid || !isTimeValid}>
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Book via WhatsApp
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Quick Contact */}
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Button asChild variant="outline" className="flex-1">
                  <a href="tel:9650061103">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </a>
                </Button>
                <Button asChild className="flex-1 bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)]">
                  <a
                    href="https://wa.me/919650061103?text=Hi!%20I%20would%20like%20to%20book%20an%20appointment."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Salon Gallery Section */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-3">
              Our Salon
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take a glimpse of our beautiful salon and the amazing transformations we create
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {salonImages.map((image, index) => (
              <div
                key={index}
                className="aspect-[3/4] rounded-xl overflow-hidden cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
            <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-background/95 backdrop-blur-sm border-none">
              <div className="relative flex items-center justify-center w-full h-[90vh]">
                {/* Close button */}
                <button
                  onClick={() => setLightboxOpen(false)}
                  className="absolute top-4 right-4 z-50 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                >
                  <X className="h-6 w-6 text-foreground" />
                </button>

                {/* Previous button */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 z-50 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                >
                  <ChevronLeft className="h-8 w-8 text-foreground" />
                </button>

                {/* Image */}
                <img
                  src={salonImages[currentImageIndex].src}
                  alt={salonImages[currentImageIndex].alt}
                  className="max-w-full max-h-full object-contain animate-fade-in"
                />

                {/* Next button */}
                <button
                  onClick={nextImage}
                  className="absolute right-4 z-50 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                >
                  <ChevronRight className="h-8 w-8 text-foreground" />
                </button>

                {/* Image counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-background/80 px-4 py-2 rounded-full">
                  <span className="text-foreground text-sm">
                    {currentImageIndex + 1} / {salonImages.length}
                  </span>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl overflow-hidden border border-border relative">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Computer%20Gali%2C%20near%20NSG%20Campus%2C%20Sector%201B%2C%20Manesar%2C%20Gurugram%2C%20Haryana%20122051"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 left-3 z-10 text-sm text-primary hover:text-primary/80 hover:underline bg-background/90 px-2 py-1 rounded"
            >
              View larger map
            </a>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3511.405479316859!2d76.93657467527811!3d28.346588275822192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8304deb977702d31%3A0xd254ed6fb05051b0!2sPriyanka%20Makeover!5e0!3m2!1sen!2sin!4v1768041011222!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Priyanka Makeover Location"
              className="w-full"
            />
          </div>
          <div className="text-center mt-6">
            <p className="text-muted-foreground mb-3">
              Priyanka Makeover, Computer Gali, near NSG Campus, Sector 1B, Manesar, Gurugram, Haryana 122051
            </p>
            <Button asChild variant="outline">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Computer%20Gali%2C%20near%20NSG%20Campus%2C%20Sector%201B%2C%20Manesar%2C%20Gurugram%2C%20Haryana%20122051"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin className="mr-2 h-4 w-4" />
                Get Directions
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
