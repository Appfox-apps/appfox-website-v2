import Link from "next/link";
import Image from "next/image";
import {
  integrationCategories,
  getIntegrationsByCategory,
  type IntegrationEntry,
} from "@/data/subscription-integrations";
import i from "@/components/storefront/inner.module.css";
import s from "@/components/storefront/storefront.module.css";

function IntegrationTile({ integration }: { integration: IntegrationEntry }) {
  const inner = (
    <>
      {integration.logoSrc ? (
        <Image
          src={integration.logoSrc}
          alt=""
          width={56}
          height={56}
          className={i.logo}
        />
      ) : null}
      <span className={i.badge}>{integration.type === "native" ? "Native" : "Works with"}</span>
      <h3>{integration.name}</h3>
      <p>{integration.description}</p>
    </>
  );

  if (!integration.href) return <div className={i.tile}>{inner}</div>;

  const external = integration.href.startsWith("http");
  return (
    <Link
      href={integration.href}
      className={i.tile}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {inner}
    </Link>
  );
}

export function SubscriptionIntegrations() {
  return (
    <div className={i.integrations}>
      {integrationCategories.map((category) => {
        const integrations = getIntegrationsByCategory(category.slug);
        if (integrations.length === 0) return null;
        return (
          <section key={category.slug} className={i.group}>
            <p className={s.kicker}>{category.name}</p>
            <h2>{category.description}</h2>
            <ul className={i.grid}>
              {integrations.map((integration) => (
                <li key={integration.slug}>
                  <IntegrationTile integration={integration} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
