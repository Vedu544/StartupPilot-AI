import { tickerItems } from "../mock/data";

export function LiveTickerStrip() {
  const items = [...tickerItems, ...tickerItems];

  return (
    <div className="bg-gray-900 text-white py-2 overflow-hidden">
      <div className="flex items-center animate-marquee whitespace-nowrap">
        {items.map((item, index) => (
          <span key={index} className="flex items-center gap-2 px-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
