import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Heart, Scissors, Hand, Footprints, Building2 } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/social";
import bridal1 from "@/assets/gallery/bridal-1.webp";
import bridal2 from "@/assets/gallery/bridal-2.webp";
import partyMakeup from "@/assets/gallery/party-makeup.webp";
import facialTreatment from "@/assets/gallery/facial-treatment.webp";
import hairStyling from "@/assets/gallery/hair-styling.webp";
import hairTreatment from "@/assets/gallery/hair-treatment.webp";
import hairColor from "@/assets/gallery/hair-color.webp";
import nailArt from "@/assets/gallery/nail-art.webp";
import manicure from "@/assets/gallery/manicure.webp";
import engagementMakeup from "@/assets/gallery/engagement-makeup.webp";
import goldFacial from "@/assets/gallery/gold-facial.webp";
import pedicure from "@/assets/gallery/pedicure.webp";
import hairSmoothing from "@/assets/gallery/hair-smoothing.webp";
import waxing from "@/assets/gallery/waxing.webp";
import makeup2 from "@/assets/transformations/makeup2.jpg";
import makeup3 from "@/assets/transformations/makeup3.jpg";
import salonStorefront from "@/assets/salon/storefront.webp";
import salonInterior1 from "@/assets/salon/interior-1.webp";
import salonInterior2 from "@/assets/salon/interior-2.webp";
import salonInterior3 from "@/assets/salon/interior-3.webp";
import salonInterior4 from "@/assets/salon/interior-4.webp";

const galleryData = {
  all: { title: "All", icon: Sparkles },
  bridal: { title: "Bridal", icon: Sparkles },
  facial: { title: "Facials", icon: Heart },
  hair: { title: "Hair", icon: Scissors },
  nails: { title: "Nails", icon: Hand },
  body: { title: "Body Care", icon: Footprints },
  salon: { title: "Salon Ambiance", icon: Building2 },
};

const galleryImages = [
  { id: 1, category: "bridal", title: "Bridal Makeup 1", alt: "Bridal makeup by Priyanka Makeover in Manesar", image: bridal1 },
  { id: 2, category: "bridal", title: "Bridal Makeup 2", alt: "Bridal beauty look created at Priyanka Makeover", image: bridal2 },
  { id: 3, category: "bridal", title: "Party Makeup", alt: "Party makeup look by Priyanka Makeover", image: partyMakeup },
  { id: 4, category: "facial", title: "Facial Treatment", alt: "Beauty facial service at Priyanka Makeover Manesar", image: facialTreatment },
  { id: 5, category: "hair", title: "Hair Styling", alt: "Occasion hair styling at Priyanka Makeover", image: hairStyling },
  { id: 6, category: "hair", title: "Hair Treatment", alt: "Hair treatment service at Priyanka Makeover in Manesar", image: hairTreatment },
  { id: 7, category: "hair", title: "Hair Color", alt: "Hair colour service at Priyanka Makeover", image: hairColor },
  { id: 8, category: "nails", title: "Nail Art", alt: "Nail art created at Priyanka Makeover", image: nailArt },
  { id: 9, category: "nails", title: "Manicure", alt: "Manicure service at Priyanka Makeover in Manesar", image: manicure },
  { id: 10, category: "bridal", title: "Engagement Makeup", alt: "Engagement makeup look by Priyanka Makeover", image: engagementMakeup },
  { id: 11, category: "facial", title: "Gold Facial", alt: "Gold facial treatment at Priyanka Makeover", image: goldFacial },
  { id: 12, category: "nails", title: "Pedicure", alt: "Pedicure service at Priyanka Makeover in Manesar", image: pedicure },
  { id: 13, category: "hair", title: "Hair Smoothing", alt: "Hair smoothening treatment at Priyanka Makeover", image: hairSmoothing },
  { id: 14, category: "body", title: "Waxing", alt: "Waxing service at Priyanka Makeover in Manesar", image: waxing },
  { id: 15, category: "bridal", title: "Bridal Elegance Makeover", alt: "Bridal elegance makeover at Priyanka Makeover", image: makeup2 },
  { id: 16, category: "bridal", title: "Radiant Beauty Transformation", alt: "Radiant beauty transformation at Priyanka Makeover", image: makeup3 },
  { id: 17, category: "salon", title: "Salon Storefront & Entrance", alt: "Priyanka Makeover entrance in Sector 1B, Manesar", image: salonStorefront },
  { id: 18, category: "salon", title: "Styling Station & Interior", alt: "Styling station inside Priyanka Makeover", image: salonInterior1 },
  { id: 19, category: "salon", title: "Beauty Products & Tools", alt: "Beauty products and tools at Priyanka Makeover", image: salonInterior2 },
  { id: 20, category: "salon", title: "Beauty Treatment Area", alt: "Beauty treatment area at Priyanka Makeover in Manesar", image: salonInterior3 },
  { id: 21, category: "salon", title: "Client Waiting Lounge", alt: "Waiting area at Priyanka Makeover salon", image: salonInterior4 },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const filteredImages = activeTab === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeTab);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-secondary via-background to-accent/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
              Our Gallery
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore our work and see the beautiful transformations we create
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="flex flex-wrap justify-center gap-2 h-auto bg-transparent mb-10">
              {Object.entries(galleryData).map(([key, value]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-5 py-2.5 rounded-full border border-border flex items-center gap-2"
                >
                  <value.icon className="h-4 w-4" />
                  {value.title}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={activeTab}>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredImages.map((image) => (
                  <Dialog key={image.id}>
                    <DialogTrigger asChild>
                      <div
                        className="group relative aspect-square rounded-2xl overflow-hidden bg-muted cursor-pointer"
                        onClick={() => setSelectedImage(image.id)}
                      >
                        {/* Image or Placeholder */}
                        {image.image ? (
                          <img 
                            src={image.image} 
                            alt={image.alt}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center bg-secondary/50">
                            <div className="text-center p-4">
                              <Sparkles className="h-8 w-8 mx-auto mb-2 text-primary/30" />
                              <p className="text-sm text-muted-foreground">{image.title}</p>
                            </div>
                          </div>
                        )}

                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <p className="text-primary-foreground font-medium">{image.title}</p>
                          <p className="text-primary-foreground/70 text-sm capitalize">{image.category}</p>
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl p-0 overflow-hidden">
                      {image.image ? (
                        <img 
                          src={image.image} 
                          alt={image.alt}
                          className="w-full h-auto max-h-[80vh] object-contain"
                        />
                      ) : (
                        <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                          <div className="text-center p-8">
                            <Sparkles className="h-16 w-16 mx-auto mb-4 text-primary/30" />
                            <h3 className="text-xl font-semibold text-foreground mb-2">{image.title}</h3>
                            <p className="text-muted-foreground capitalize">{image.category}</p>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Info */}
          <div className="mt-12 text-center">
            <div className="bg-secondary/50 rounded-xl p-6 max-w-2xl mx-auto">
              <p className="text-muted-foreground break-words">
                📸 These are placeholder images. Follow us on Instagram{' '}
                {SOCIAL_LINKS.instagram.map((item, idx) => (
                  <span key={item.id}>
                    {idx > 0 && ' and '}
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.ariaLabel}
                      className="text-primary font-medium hover:underline break-all sm:break-words"
                    >
                      {item.handle}
                    </a>
                  </span>
                ))}
                {' or subscribe on YouTube '}
                <a
                  href={SOCIAL_LINKS.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={SOCIAL_LINKS.youtube.ariaLabel}
                  className="text-primary font-medium hover:underline break-words"
                >
                  {SOCIAL_LINKS.youtube.displayName}
                </a>
                {' '}
                for our latest work!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;