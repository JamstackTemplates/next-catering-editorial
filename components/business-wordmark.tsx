export function BusinessWordmark({ name }: { name: string }) {
  return name.split('&').map((part, index) => (
    <span key={index}>
      {index > 0 && <span className="font-normal not-italic text-saffron">&amp;</span>}
      {part}
    </span>
  ));
}
