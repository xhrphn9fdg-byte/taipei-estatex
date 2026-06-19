type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-white">
      <div className="page-shell py-10">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-harbor">{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal text-ink md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">{description}</p>
      </div>
    </section>
  );
}
