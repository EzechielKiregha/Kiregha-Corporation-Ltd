import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { ServiceCheckout } from "@/components/public/service-checkout";

type Params = Promise<{ offerSlug: string }>;
export const instant = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  await connection();
  const { offerSlug } = await params;
  const offer = await db.serviceOffer.findUnique({ where: { slug: offerSlug }, include: { elementService: true } });
  if (!offer || offer.status !== "PUBLISHED" || !offer.visible || offer.noIndex) return { robots: { index: false, follow: false } };
  return { title: offer.seoTitle ?? offer.title, description: offer.seoDescription ?? offer.shortDescription, openGraph: offer.ogImage ? { images: [offer.ogImage] } : undefined };
}

export default async function ServiceDetailPage({ params }: { params: Params }) {
  await connection();
  const { offerSlug } = await params;
  const offer = await db.serviceOffer.findUnique({
    where: { slug: offerSlug },
    include: {
      elementService: true,
      paymentPlans: {
        where: { enabled: true },
        include: { milestones: { orderBy: { position: "asc" } } },
        orderBy: { position: "asc" },
      },
    },
  });
  if (!offer || offer.status !== "PUBLISHED" || !offer.visible) notFound();
  const settings = await db.siteSettings.findFirst();
  const price = offer.pricingMode === "REQUEST_QUOTE" ? "Request a quotation" : offer.pricingMode === "RANGE"
    ? `${offer.currency} ${Number(offer.minimumPrice).toLocaleString()} – ${Number(offer.maximumPrice).toLocaleString()}`
    : `${offer.pricingMode === "STARTING_AT" ? "Starting at " : ""}${offer.currency} ${Number(offer.pricingMode === "STARTING_AT" ? offer.minimumPrice : offer.priceAmount).toLocaleString()}`;
  const plan = offer.paymentPlans[0];
  return (
    <main>
      <section className="service-detail-hero" style={{ "--accent": offer.elementService.accent ?? "#1682DB" } as React.CSSProperties}>
        <div><span className="service-detail-element">{offer.elementService.symbol}</span><p className="eyebrow">{offer.elementService.atomicNumber} · {offer.elementService.title}</p><h1>{offer.title}</h1><p>{offer.shortDescription}</p></div>
      </section>
      <div className="service-detail-layout">
        <article className="service-detail-copy">
          {offer.description ? <section><div className="section-kicker">OVERVIEW</div><p>{offer.description}</p></section> : null}
          {offer.scope ? <section><h2>Scope</h2><p>{offer.scope}</p></section> : null}
          {offer.deliverables.length ? <section><h2>What is included</h2><ul>{offer.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></section> : null}
          {offer.requirements.length ? <section><h2>Requirements</h2><ul>{offer.requirements.map((item) => <li key={item}>{item}</li>)}</ul></section> : null}
          {offer.process.length ? <section><h2>Working process</h2><ol>{offer.process.map((item) => <li key={item}>{item}</li>)}</ol></section> : null}
          {offer.estimatedDuration ? <section><h2>Estimated duration</h2><p>{offer.estimatedDuration}</p></section> : null}
        </article>
        <aside className="service-pricing-panel">
          <span>Service offer</span><h2>{price}</h2>
          <p className="service-negotiability">{offer.negotiability === "NEGOTIABLE" ? "Negotiable" : "Non-negotiable"}</p>
          {plan ? <div className="payment-plan"><h3>{plan.name}</h3>{plan.description ? <p>{plan.description}</p> : null}<ol>{plan.milestones.map((milestone) => <li key={milestone.id}><b>{milestone.percentage}%</b><span>{milestone.label}</span>{milestone.description ? <small>{milestone.description}</small> : null}{milestone.isConditionalDiscount ? <small>{milestone.conditionText}</small> : null}</li>)}</ol></div> : null}
          <p className="payment-explanation">Prices are in USD. Offers are negotiable unless explicitly stated otherwise.</p>
          <ServiceCheckout offerId={offer.id} offerTitle={offer.title} offerSlug={offer.slug} price={price} negotiability={offer.negotiability} elementSymbol={offer.elementService.symbol} email={settings?.companyEmail ?? settings?.contactEmail ?? null} whatsapp={settings?.companyWhatsApp ?? null} paymentPlan={plan ? { name: plan.name, milestones: plan.milestones.map((item) => ({ label: item.label, percentage: item.percentage, isConditionalDiscount: item.isConditionalDiscount, conditionText: item.conditionText })) } : null} />
        </aside>
      </div>
    </main>
  );
}
