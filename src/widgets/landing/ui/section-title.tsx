interface SectionTitleProps {
  label: string;
  title: string;
}

export const SectionTitle = ({ label, title }: SectionTitleProps) => {
  return (
    <>
      <div className=" mb-5 flex items-center gap-3">
        <div className="h-px w-8 bg-blue-500"></div>
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">
          {label}
        </span>
      </div>
      <h2 className=" font-display mb-16 text-balance text-3xl leading-tight tracking-tighter text-white md:text-5xl">
        {title}
      </h2>
    </>
  );
};
