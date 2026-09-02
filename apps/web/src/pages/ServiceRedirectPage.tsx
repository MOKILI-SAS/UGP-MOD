import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { SERVICES } from "@ugpmod/shared";
import { useUiStore } from "@/lib/store";
import { ServicesPage } from "./ServicesPage";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceRedirectPage() {
  const { slug } = useParams();
  const openService = useUiStore((s) => s.openService);
  const exists = SERVICES.some((item) => item.slug === slug);

  useEffect(() => {
    if (slug && exists) openService(slug);
  }, [slug, exists, openService]);

  if (!exists) return <NotFoundPage />;
  return <ServicesPage />;
}
