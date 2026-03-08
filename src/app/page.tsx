"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroLogo from "@/components/sections/hero/HeroLogo";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import BlogCardThree from "@/components/sections/blog/BlogCardThree";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Heart, Cake, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="mediumLargeSizeMediumTitles"
      background="fluid"
      cardStyle="gradient-mesh"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Fatih Platin Pastanesi"
          navItems={[
            { name: "Hakkımızda", id: "about" },
            { name: "Ürünler", id: "products" },
            { name: "Yorumlar", id: "testimonials" },
            { name: "İletişim", id: "contact" },
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Fatih Platin Pastanesi"
          description="Keçiören'in En Taze Pastaları"
          buttons={[
            { text: "Menüye Bak", href: "#products" },
            {
              text: "Yol Tarifi Al",              href: "https://maps.google.com/?q=Kanuni+Mahallesi+Osmangazi+Caddesi+63/B+Keçiören+Ankara"},
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/close-up-shot-caramel-vanilla-cupcakes-with-cream-chocolate-decoration-copyspace-food-eating-sugar-sweet-concept_7502-5464.jpg"
          imageAlt="Taze pastalar ve pastane vitrin fotoğrafı"
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="Hakkımızda"
          tagIcon={Heart}
          title="Lezzet ve Kalitenin Buluştuğu Pastane"
          description="Fatih Platin Pastanesi"
          subdescription="Ankara Keçiören'in Güvenilir Pastanesi"
          icon={Heart}
          imageSrc="http://img.b2bpic.net/free-photo/close-up-pastry-chef-preparing-food_23-2149039004.jpg"
          imageAlt="Fatih Platin Pastanesi iç mekan"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="products" data-section="products">
        <FeatureCardTwentyOne
          title="Ürün Kategorilerimiz"
          description="Her gün taze üretilen, özenle hazırlanmış ürünlerimizle tatlı bir deneyim yaşayın."
          tag="Ürünler"
          tagIcon={Cake}
          tagAnimation="slide-up"
          accordionItems={[
            {
              id: "1",              title: "🎂 Pastalar",              content:
                "Doğum günü pastaları, özel tasarım pastalar ve çikolatalı pastalar. Her biri taze malzemelerle hazırlanır."},
            {
              id: "2",              title: "🍰 Tatlılar",              content:
                "Cheesecake, Trileçe ve sütlü tatlılar. Geleneksel ve modern tatlı çeşitleri."},
            {
              id: "3",              title: "🥐 Fırın Ürünleri",              content:
                "Poğaça, açma ve simit. Sabahın erken saatlerinden başlayarak taze üretim."},
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/little-chocolate-decorated-like-pineapple-stands-dish_1304-4709.jpg"
          imageAlt="Çeşitli pastane ürünleri"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          mediaPosition="right"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          testimonials={[
            {
              id: "1",              name: "Murat",              role: "Müşteri",              company: "Keçiören Sakinleri",              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/young-hispanic-girl-smiling-happy-standing-city_839833-15335.jpg",              imageAlt: "Murat"},
            {
              id: "2",              name: "Tülay",              role: "Müşteri",              company: "Keçiören Sakinleri",              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/portrait-confident-businesswoman_107420-84872.jpg",              imageAlt: "Tülay"},
            {
              id: "3",              name: "Betül Fidan",              role: "Müşteri",              company: "Keçiören Sakinleri",              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/happy-beautiful-young-woman-standing-posing-co-working-coffee-shop-interior-looking-camera-smiling_74855-9955.jpg",              imageAlt: "Betül Fidan"},
            {
              id: "4",              name: "Ahmet",              role: "Müşteri",              company: "Keçiören Sakinleri",              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/young-man-holding-car-keys-by-his-new-car_1303-28474.jpg",              imageAlt: "Ahmet"},
          ]}
          title="Müşteri Yorumları"
          description="Fatih Platin Pastanesi'ni ziyaret eden müşterilerimizin gerçek yorumları"
          tag="Yorumlar"
          tagIcon={Star}
          tagAnimation="slide-up"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="why-us" data-section="why-us">
        <MetricCardEleven
          metrics={[
            {
              id: "1",              value: "Her Gün",              title: "Taze Üretim",              description: "Sabahından başlayarak taze ürünler",              imageSrc:
                "http://img.b2bpic.net/free-photo/border-from-leaves-buns_23-2147869496.jpg?_wi=1",              imageAlt: "Taze pastane ürünleri"},
            {
              id: "2",              value: "100%",              title: "Kaliteli Malzeme",              description: "Seçilmiş ve en iyi malzemeler",              imageSrc:
                "http://img.b2bpic.net/free-photo/cake-with-candles-burning-evening_1304-4044.jpg?_wi=1",              imageAlt: "Premium pastane"},
            {
              id: "3",              value: "25+",              title: "Yıl Deneyim",              description: "Mahallede güvenilir pastane",              imageSrc:
                "http://img.b2bpic.net/free-photo/side-view-people-relaxing-indoors_23-2151030587.jpg?_wi=1",              imageAlt: "Pastane iç mekan"},
            {
              id: "4",              value: "Her Zaman",              title: "Güler Yüzlü Hizmet",              description: "Misafir memnuniyeti bizim önceliğimiz",              imageSrc:
                "http://img.b2bpic.net/free-photo/home-celebration-friends-family-festive-table_169016-2312.jpg",              imageAlt: "Özel tasarım pasta"},
          ]}
          animationType="slide-up"
          title="Neden Bizi Seçmelisiniz"
          description="Kalite, güvenilirlik ve lezzet konusunda biz var"
          tag="Seçkin Sebepler"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="gallery" data-section="gallery">
        <BlogCardThree
          blogs={[
            {
              id: "1",              category: "Tatlılar",              title: "Taze Fırın Ürünleri",              excerpt:
                "Her gün sabahından itibaren taze üretilen poğaça, açma ve simit çeşitleri",              imageSrc:
                "http://img.b2bpic.net/free-photo/border-from-leaves-buns_23-2147869496.jpg?_wi=2",              imageAlt: "Taze fırın ürünleri",              authorName: "Fatih Platin Pastanesi",              authorAvatar:
                "http://img.b2bpic.net/free-photo/border-from-leaves-buns_23-2147869496.jpg",              date: "Her Gün"},
            {
              id: "2",              category: "Özel Tasarım",              title: "Doğum Günü Pastaları",              excerpt:
                "Özel gün pastaları, doğum günü tasarımları ve kişiye özel pastalar",              imageSrc:
                "http://img.b2bpic.net/free-photo/cake-with-candles-burning-evening_1304-4044.jpg?_wi=2",              imageAlt: "Doğum günü pasta",              authorName: "Fatih Platin Pastanesi",              authorAvatar:
                "http://img.b2bpic.net/free-photo/cake-with-candles-burning-evening_1304-4044.jpg",              date: "Sipariş Üzerine"},
            {
              id: "3",              category: "Mekan",              title: "Pastane Vitrin ve İç Mekan",              excerpt: "Sıcak ve davetkar ortamımızda tatlı bir mola verin",              imageSrc:
                "http://img.b2bpic.net/free-photo/side-view-people-relaxing-indoors_23-2151030587.jpg?_wi=2",              imageAlt: "Pastane iç mekan",              authorName: "Fatih Platin Pastanesi",              authorAvatar:
                "http://img.b2bpic.net/free-photo/side-view-people-relaxing-indoors_23-2151030587.jpg",              date: "Her Gün Açık"},
          ]}
          animationType="slide-up"
          title="Galeri"
          description="Fatih Platin Pastanesi'nin en güzel ürün ve mekan fotoğrafları"
          tag="Galeri"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Hemen İletişime Geçin! WhatsApp veya telefon ile sipariş verin. Keçiören'de en taze pastaları size getiriyoruz."
          animationType="entrance-slide"
          buttons={[
            { text: "WhatsApp ile Sipariş", href: "https://wa.me/903125805328" },
            { text: "Telefon: 0312 580 53 28", href: "tel:+903125805328" },
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Fatih Platin Pastanesi"
          columns={[
            {
              items: [
                { label: "Hakkımızda", href: "#about" },
                { label: "Ürünler", href: "#products" },
                { label: "Galeri", href: "#gallery" },
              ],
            },
            {
              items: [
                { label: "İletişim", href: "#contact" },
                { label: "WhatsApp", href: "https://wa.me/903125805328" },
                { label: "Telefon", href: "tel:+903125805328" },
              ],
            },
            {
              items: [
                {
                  label: "Kanuni Mahallesi",                  href: "https://maps.google.com/?q=Kanuni+Mahallesi+Osmangazi+Caddesi+63/B+Keçiören+Ankara"},
                {
                  label: "Osmangazi Caddesi 63/B",                  href: "https://maps.google.com/?q=Kanuni+Mahallesi+Osmangazi+Caddesi+63/B+Keçiören+Ankara"},
                { label: "05:00 - 00:00", href: "#" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
