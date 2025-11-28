"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardFour from '@/components/sections/feature/FeatureCardFour';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TeamCardThree from '@/components/sections/team/TeamCardThree';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Heart, ChefHat, Users, Utensils, Star, Mail } from "lucide-react";

export default function TrattoriaPage() {
  const handleReservation = (data: Record<string, string>) => {
    console.log('Reservation data:', data);
  };

  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="gradientBars"
      cardStyle="glass-depth"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Trattoria"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329158616-f9jcslsi.jpg"
          logoAlt="Trattoria Logo"
          button={{
            text: "Reserve Table",
            href: "contact"
          }}
          className="bg-card/50 backdrop-blur-sm"
          buttonClassName="text-sm font-semibold"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="TRATTORIA"
          description="Authentic Italian cuisine crafted with passion and the finest ingredients"
          buttons={[
            { text: "View Menu", href: "menu" },
            { text: "Reserve Now", href: "contact" }
          ]}
          slides={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329159825-v0nh5ojl.jpg",
              imageAlt: "Fresh homemade Italian pasta"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329161056-mros6bwr.jpg",
              imageAlt: "Creamy saffron risotto"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329162275-kvvr12wz.jpg",
              imageAlt: "Mediterranean seafood pasta"
            }
          ]}
          autoplayDelay={4000}
          showDimOverlay={true}
          containerClassName="min-h-screen"
          logoClassName="text-6xl font-bold tracking-tight"
          descriptionClassName="text-lg font-light tracking-wide"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Our Story"
          description="For over 20 years, Trattoria has been serving authentic Italian cuisine to our beloved community. Founded by chef Marco Rossi, we remain committed to using only the finest imported ingredients and traditional cooking methods passed down through generations."
          tag="Heritage"
          tagIcon={Heart}
          bulletPoints={[
            {
              title: "Authentic Recipes",
              description: "Traditional dishes prepared using century-old family recipes from various regions of Italy",
              icon: ChefHat
            },
            {
              title: "Premium Ingredients",
              description: "Hand-selected imported products including extra virgin olive oil, San Marzano tomatoes, and fresh herbs"
            },
            {
              title: "Warm Hospitality",
              description: "A welcoming atmosphere where guests feel like family, with personalized service and attention to detail",
              icon: Users
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329163511-pve5y2f8.jpg"
          imageAlt="Rustic Italian restaurant interior"
          imagePosition="right"
          textboxLayout="default"
          buttons={[
            { text: "Learn More", href: "about" }
          ]}
        />
      </div>

      <div id="menu" data-section="menu">
        <FeatureCardFour
          title="Our Specialties"
          description="Discover our signature dishes prepared with passion and the finest ingredients"
          tag="Menu"
          tagIcon={Utensils}
          features={[
            {
              title: "Handmade Pasta",
              description: "Fresh egg pasta made daily in our kitchen using traditional techniques and premium durum wheat",
              icon: ChefHat
            },
            {
              title: "Wood-Fired Risotto",
              description: "Creamy Arborio rice dishes prepared over open flames with seasonal ingredients and Italian wines",
              icon: Star
            },
            {
              title: "Fresh Seafood",
              description: "Daily catches prepared simply with olive oil, garlic, and fresh herbs to highlight natural flavors",
              icon: Heart
            },
            {
              title: "Seasonal Vegetables",
              description: "Market-fresh produce prepared to showcase the authentic flavors of Italian countryside cuisine",
              icon: Users
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          carouselMode="buttons"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Guest Reviews"
          description="Hear from our satisfied diners who have experienced authentic Italian hospitality"
          tag="Testimonials"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Elena Moretti",
              role: "Food Critic",
              company: "Culinary Magazine",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329164864-uijt6fir.jpg",
              imageAlt: "Elena Moretti"
            },
            {
              id: "2",
              name: "Giovanni Russo",
              role: "Regular Guest",
              company: "Local Community",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329166403-ei7aivza.jpg",
              imageAlt: "Giovanni Russo"
            },
            {
              id: "3",
              name: "Sophia Benedetti",
              role: "Wine Enthusiast",
              company: "Wine Lovers Club",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329168114-1qq9u1c8.jpg",
              imageAlt: "Sophia Benedetti"
            },
            {
              id: "4",
              name: "Marco Santoro",
              role: "Chef",
              company: "Michelin Guide",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329169320-f3evq0rn.jpg",
              imageAlt: "Marco Santoro"
            }
          ]}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          carouselMode="buttons"
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardThree
          title="Meet Our Team"
          description="Passionate culinary professionals dedicated to creating unforgettable dining experiences"
          tag="Our Team"
          tagIcon={Users}
          members={[
            {
              id: "1",
              name: "Marco Rossi",
              role: "Executive Chef & Founder",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329170436-4y9p18o0.jpg",
              imageAlt: "Marco Rossi, Executive Chef",
              socialLinks: [
                { icon: Mail, url: "mailto:marco@trattoria.com" }
              ]
            },
            {
              id: "2",
              name: "Giulia Moretti",
              role: "Head Sommelier",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329171572-0mssdxk1.jpg",
              imageAlt: "Giulia Moretti, Head Sommelier",
              socialLinks: [
                { icon: Mail, url: "mailto:giulia@trattoria.com" }
              ]
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          carouselMode="buttons"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Reserve Your Table"
          description="Join us for an unforgettable evening of authentic Italian cuisine and warm hospitality. Book your reservation today."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: true
            },
            {
              name: "date",
              type: "date",
              placeholder: "Preferred Date",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Special requests or dietary requirements",
            rows: 4,
            required: false
          }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329163511-pve5y2f8.jpg"
          imageAlt="Restaurant ambiance"
          mediaPosition="right"
          buttonText="Reserve Table"
          onSubmit={handleReservation}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Restaurant",
              items: [
                { label: "Menu", href: "menu" },
                { label: "About Us", href: "about" },
                { label: "Private Events", href: "events" }
              ]
            },
            {
              title: "Connect",
              items: [
                { label: "Make a Reservation", href: "contact" },
                { label: "Contact Us", href: "contact" },
                { label: "Location & Hours", href: "contact" }
              ]
            },
            {
              title: "Legal",
              items: [
                { label: "Privacy Policy", href: "privacy" },
                { label: "Terms & Conditions", href: "terms" }
              ]
            }
          ]}
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1764329158616-f9jcslsi.jpg"
          logoWidth={40}
          logoHeight={40}
          copyrightText="© 2025 Trattoria. Authentic Italian Cuisine."
          containerClassName="max-w-7xl mx-auto"
        />
      </div>
    </ThemeProvider>
  );
}