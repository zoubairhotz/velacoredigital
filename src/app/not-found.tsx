import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section bg-page">
      <div className="container-page flex flex-col items-center gap-5 py-12 text-center">
        <p className="font-mono text-sm font-semibold tabular-nums text-accent-strong">Erreur 404</p>
        <h1 className="text-balance text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Cette page est introuvable
        </h1>
        <p className="max-w-md text-base leading-7 text-muted">
          Le lien est peut-être obsolète ou la page a été déplacée. Retournez à l&apos;accueil ou contactez-nous
          pour être orienté.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/" className="btn-primary">
            <Home className="h-4 w-4" aria-hidden="true" />
            Retour à l&apos;accueil
          </Link>
          <Link href="/contact" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}
