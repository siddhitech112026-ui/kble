export function ScrollStatement({ text, className }: { text: string; className: string }) {
  return <p className={className + ' reveal'}>{text}</p>;
}
