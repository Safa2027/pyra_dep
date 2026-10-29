export function ContactForm() {
  return (
    <section className="w-full">
      <h2 className="mb-4 text-3xl font-bold">
        Parlons de votre projet
      </h2>

      <p className="mb-6">
        Décrivez votre projet à PYRA en remplissant notre formulaire.
      </p>

      <iframe
        src="https://docs.google.com/forms/d/e/1FAIpQLSdeVOo9kgfIFy7EzAcYaWenABXMcBYM3sA-d7qVw1gqRva6Aw/viewform?embedded=true"
        title="Formulaire de commande PYRA"
        width="100%"
        height="1400"
        className="w-full border-0"
        loading="lazy"
      />

      <div className="mt-4">
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSdeVOo9kgfIFy7EzAcYaWenABXMcBYM3sA-d7qVw1gqRva6Aw/viewform"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-block"
        >
          Ouvrir le formulaire en plein écran ↗
        </a>
      </div>
    </section>
  );
}