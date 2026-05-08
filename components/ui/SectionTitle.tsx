interface Props {
  title: string;
  subtitle: string;
}

const SectionTitle = ({ title, subtitle }: Props) => {
  return (
    <div className="mb-16 text-center">
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-400">
        {subtitle}
      </p>

      <h2 className="text-4xl font-bold md:text-5xl">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;