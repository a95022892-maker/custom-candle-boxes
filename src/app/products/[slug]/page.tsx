import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuoteForm from "@/components/forms/QuoteForm";
import Customizer from "@/components/sections/Customizer";
import Faqs from "@/components/sections/Faqs";
import ProductContent from "@/components/sections/product/ProductContent";
import ProductGallery from "@/components/sections/product/ProductGallery";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { PRODUCT_PAGES, findProductPage } from "@/data/product-pages";
import { SITE } from "@/data/site";
import { classNames } from "@/lib/class-names";
import styles from "@/app/allCss/productCss/product.module.css";

/** One template for every product. The text and photos live in `src/data`. */
export function generateStaticParams() {
  return PRODUCT_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = findProductPage((await params).slug);
  if (!product) return {};

  const title = product.metaTitle;
  const description = product.metaDescription;
  // The first gallery photo is the picture shown when the link is shared.
  const [{ src, alt }] = product.photos;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: SITE.name,
      type: "website",
      url: `/products/${product.slug}`,
      images: [{ url: src, alt }],
    },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const product = findProductPage((await params).slug);
  if (!product) notFound();

  return (
    <main className={styles.page}>
      <Breadcrumb current={product.name} />

      <div className={classNames("container", styles.intro)}>
        <div>
          <h1 className={styles.title}>{product.title}</h1>
          <ProductGallery photos={product.photos} />
        </div>
        <QuoteForm variant="product" defaultSubject={product.name} />
      </div>

      <Customizer
        variant="product"
        heading={
          <div className={styles.customizerHeading}>
            <h2>Design Your Personalized Candle Boxes Today</h2>
            <p>
              Ready to transform your candle presentation? Follow our simple
              guide to selecting the best specifications for your candle
              packaging.
            </p>
          </div>
        }
      />
      <ProductContent product={product} />
      <Faqs highlight="Custom Candle Boxes" items={product.faqs} />
    </main>
  );
}
