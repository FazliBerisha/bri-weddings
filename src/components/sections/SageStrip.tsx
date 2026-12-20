export function SageStrip() {
  const items = ['Weddings', 'Engagements', 'Birthdays', 'Graduations', 'Corporate', 'Elopements', 'Destination'];

  return (
    <div
      aria-hidden="true"
      className="bg-sage text-cream py-[18px]"
    >
      <div className="wrap flex flex-wrap justify-center gap-x-9 gap-y-2 font-serif italic text-[24px]">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}
