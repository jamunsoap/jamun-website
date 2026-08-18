"use client";

import { useEffect, useState } from "react";
import { PackOption, Product } from "@/types/product";
import { productService } from "@/services/productService";

export function useProduct(slug?: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedPack, setSelectedPack] = useState<PackOption | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    const load = async () => {
      const data = slug
        ? await productService.getProductBySlug(slug)
        : await productService.getFeaturedProduct();

      if (isMounted) {
        setProduct(data);
        if (data.packOptions && data.packOptions.length > 0) {
          // Select bestseller by default or first option
          const defaultPack = data.packOptions.find((p) => p.isBestseller) || data.packOptions[0];
          setSelectedPack(defaultPack);
        }
        setIsLoading(false);
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  return {
    product,
    selectedPack,
    setSelectedPack,
    selectedImageIndex,
    setSelectedImageIndex,
    isLoading,
  };
}
