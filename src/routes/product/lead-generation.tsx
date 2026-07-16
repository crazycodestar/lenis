import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/product-page";
import { leadGenerationProduct } from "@/data/products";

export const Route = createFileRoute("/product/lead-generation")({
  component: LeadGenerationPage,
});

function LeadGenerationPage() {
  return <ProductPage content={leadGenerationProduct} />;
}
