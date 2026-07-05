export default function Card({ title, price }: { title: string; price: string }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <span className="price">{price}</span>
    </div>
  );
}

export function PricingGrid() {
  return <div className="grid">{[1, 2, 3].map((i) => <Card key={i} title={`Tier ${i}`} price={`$${i * 9}`} />)}</div>;
}
