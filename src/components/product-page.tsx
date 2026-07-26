import { Link } from "@tanstack/react-router";
import { Section, SectionContent } from "@/components/ui/section";
import {
  FeatureDescription,
  FeatureHeader,
  FeatureItem,
  FeatureItemContent,
  FeatureItemDescription,
  FeatureItemImage,
  FeatureItemTitle,
  Features,
  FeatureTitle,
} from "@/components/ui/features";
import { Button } from "@/components/ui/button";
import { Cta } from "@/components/cta";

export type ProductFeature = {
  title: string;
  description: string;
  wide?: boolean;
};

export type ProductModule = {
  title: string;
  description: string;
  hero?: boolean;
  features: ProductFeature[];
};

export type ProductPageContent = {
  label: string;
  title: string;
  description: string;
  modules: ProductModule[];
};

export function ProductPage({ content }: { content: ProductPageContent }) {
  return (
    <>
      <Section>
        <SectionContent className="flex flex-col gap-12 pb-0">
          <div className="flex flex-col gap-6">
            <p className="text-sm font-medium text-muted-foreground">
              {content.label}
            </p>
            <FeatureHeader>
              <FeatureTitle className="sm:text-4xl">{content.title}</FeatureTitle>
              <div className="flex flex-col gap-6">
                <FeatureDescription>{content.description}</FeatureDescription>
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    className="h-9 px-5"
                    nativeButton={false}
                    render={<Link to="/pricing" />}
                  >
                    Get started free
                  </Button>
                  <Button
                    variant="outline"
                    className="h-9 px-5"
                    nativeButton={false}
                    render={<Link to="/contact" />}
                  >
                    Talk to sales
                  </Button>
                </div>
              </div>
            </FeatureHeader>
          </div>

          <div className="min-h-[320px] rounded-lg border bg-muted sm:min-h-[480px]" />
        </SectionContent>
      </Section>

      {content.modules.map((module) => (
        <Section key={module.title}>
          <SectionContent className="flex flex-col gap-12 pb-0">
            <FeatureHeader>
              <FeatureTitle>{module.title}</FeatureTitle>
              <FeatureDescription>{module.description}</FeatureDescription>
            </FeatureHeader>

            {module.hero && (
              <div className="min-h-[280px] rounded-lg border bg-muted sm:min-h-[400px]" />
            )}

            <Features className="lg:grid-cols-2 pb-0">
              {module.features.map((feature) => (
                <FeatureItem
                  key={feature.title}
                  className={feature.wide ? "lg:col-span-2" : undefined}
                >
                  <FeatureItemImage>
                    <div
                      className={
                        feature.wide ? "min-h-[320px]" : "min-h-[280px]"
                      }
                    />
                  </FeatureItemImage>
                  <FeatureItemContent>
                    <FeatureItemTitle>{feature.title}</FeatureItemTitle>
                    <FeatureItemDescription className="max-w-md">
                      {feature.description}
                    </FeatureItemDescription>
                  </FeatureItemContent>
                </FeatureItem>
              ))}
            </Features>
          </SectionContent>
        </Section>
      ))}

      <Cta />
    </>
  );
}
