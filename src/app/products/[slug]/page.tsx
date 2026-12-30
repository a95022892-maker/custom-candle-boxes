import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuoteForm from "@/components/forms/QuoteForm";
import Customizer from "@/components/sections/Customizer";
import Faqs from "@/components/sections/Faqs";
import Breadcrumb from "@/components/sections/product/Breadcrumb";
import ProductContent from "@/components/sections/product/ProductContent";
import ProductGallery from "@/components/sections/product/ProductGallery";
import { PRODUCT_PAGES, findProductPage } from "@/data/product-pages";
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

  return { title: product.metaTitle, description: product.metaDescription };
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
