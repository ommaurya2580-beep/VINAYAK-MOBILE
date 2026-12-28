import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MainHeader } from "@/components/home/MainHeader";
import { NavigationBar } from "@/components/home/NavigationBar";
import { StoreFooter } from "@/components/home/StoreFooter";
import { TopBar } from "@/components/home/TopBar";
import { ProductDetailClient } from "@/components/mobiles/ProductDetailClient";
import { SmartphoneCard } from "@/components/mobiles/SmartphoneCard";
import { getSmartphoneBySlug } from "@/lib/smartphones-repo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { smartphone } = await getSmartphoneBySlug(slug);
  if (!smartphone) {
    return { title: "Product Not Found | Vinayak Mobile" };
  }

  const fullName = smartphone.model
    .toLowerCase()
    .startsWith(smartphone.brand.toLowerCase())
    ? smartphone.model
    : `${smartphone.brand} ${smartphone.model}`;

  const primaryImage = smartphone.images?.[0];

  return {
    title: `${fullName} (${smartphone.ram}, ${smartphone.storage}) Price & Specs | Vinayak Mobile`,
    description: `${fullName} with ${smartphone.display}, ${smartphone.processor}, ${smartphone.rear_camera}, and ${smartphone.battery}. Enquire at Vinayak Mobile, Rampur (Jaunpur) for live store offers & EMI.`,
    alternates: {
      canonical: `/product/${smartphone.slug}`,
    },
    openGraph: {
      title: `${fullName} | Vinayak Mobile`,
      description: smartphone.description,
      images: primaryImage ? [{ url: primaryImage, alt: fullName }] : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { smartphone, similar } = await getSmartphoneBySlug(slug);
  if (!smartphone) {
    notFound();
  }

  const fullName = smartphone.model
    .toLowerCase()
    .startsWith(smartphone.brand.toLowerCase())
    ? smartphone.model
    : `${smartphone.brand} ${smartphone.model}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: fullName,
    brand: {
      "@type": "Brand",
      name: smartphone.brand,
    },
    description: smartphone.description,
    image: smartphone.images?.map((i) =>
      i.startsWith("http")
        ? i
        : `https://vinayak-mobile.vinayak-mobile.workers.dev${i}`
    ),
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: smartphone.price,
      availability:
        smartphone.availability === "OUT_OF_STOCK"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      seller: {
        "@type": "MobilePhoneStore",
        name: "Vinayak Mobile",
        telephone: "+91-9616931943",
      },
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TopBar />
      <MainHeader />
      <NavigationBar />

      <main className="flex-1 pb-12">
        <ProductDetailClient phone={smartphone} />

        {/* Similar Smartphones Section */}
        {similar.length > 0 && (
          <section className="mx-auto mt-8 max-w-[1440px] px-3 sm:mt-10 sm:px-6 lg:px-8">
            <div className="mb-4 flex items-center justify-between sm:mb-5">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="h-6 w-1.5 rounded-full bg-[#C90012]" />
                <h2 className="text-lg font-extrabold text-[#171717] sm:text-2xl">
                  Similar Phones You May Like
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
              {similar.map((item) => (
                <SmartphoneCard key={item.id} phone={item} />
              ))}
            </div>
          </section>
        )}
      </main>

      <StoreFooter />
    </div>
  );
}
