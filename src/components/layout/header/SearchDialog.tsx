import { useEffect, useRef, useState } from "react";
import ProductLink from "@/components/forms/ProductLink";
import Modal from "@/components/ui/Modal";
import { PRODUCTS } from "@/data/products";
import styles from "@/app/allCss/template/header.module.css";

function searchProducts(query: string) {
  const term = query.trim().toLowerCase();
  return PRODUCTS.filter((product) =>
    [product.name, product.category, ...product.highlights]
      .join(" ")
      .toLowerCase()
      .includes(term),
  );
}

function ProductSearch({ onSelect }: { onSelect: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const results = searchProducts(query);

  useEffect(() => {
    // Runs after the dialog opens, which would otherwise focus "Close".
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <input
        ref={inputRef}
        className={styles.searchInput}
        type="search"
        aria-label="Search candle boxes"
        placeholder="Try “luxury”, “shipping”, “votive”…"
        autoComplete="off"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className={styles.searchResults}>
        {results.map((product) => (
          <ProductLink
            key={product.name}
            product={product.name}
            className={styles.searchResult}
            onClick={onSelect}
          >
            {product.name}
            <small>{product.tag} →</small>
          </ProductLink>
        ))}
        {results.length === 0 && (
          <p className={styles.searchEmpty}>
            No matches — try “luxury” or “shipping”.
          </p>
        )}
      </div>
    </>
  );
}

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchDialog({ open, onClose }: SearchDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title="Find your candle box" position="top">
      <ProductSearch onSelect={onClose} />
    </Modal>
  );
}
