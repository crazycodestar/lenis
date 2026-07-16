import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/product-page";
import { automationProduct } from "@/data/products";

export const Route = createFileRoute("/product/automation")({
  component: AutomationPage,
});

function AutomationPage() {
  return <ProductPage content={automationProduct} />;
}
