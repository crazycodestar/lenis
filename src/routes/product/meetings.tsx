import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/product-page";
import { meetingsProduct } from "@/data/products";

export const Route = createFileRoute("/product/meetings")({
  component: MeetingsPage,
});

function MeetingsPage() {
  return <ProductPage content={meetingsProduct} />;
}
