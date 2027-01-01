const MAX_QUALITY = 50;
const BACKSTAGE_DOUBLE_QUALITY_SELLIN = 10;
const BACKSTAGE_TRIPLE_QUALITY_SELLIN = 5;

export class Item {
  constructor(
    public name: string,
    public sellIn: number,
    public quality: number,
  ) {}
}

export const items: Item[] = [];

function isExpired(item: Item): boolean {
  return item.sellIn < 0;
}

export function updateQuality(): void {
  for (const item of items) {
    if (item.name === "Sulfuras, Hand of Ragnaros") {
      continue;
    }

    item.sellIn -= 1;

    if (item.name === "Aged Brie") {
      const delta = isExpired(item) ? 2 : 1;
      item.quality = Math.min(MAX_QUALITY, item.quality + delta);
      continue;
    }

    if (item.name === "Backstage passes to a TAFKAL80ETC concert") {
      if (isExpired(item)) {
        item.quality = 0;
      } else {
        let delta = 1;
        if (item.sellIn < BACKSTAGE_DOUBLE_QUALITY_SELLIN) delta += 1;
        if (item.sellIn < BACKSTAGE_TRIPLE_QUALITY_SELLIN) delta += 1;
        item.quality = Math.min(MAX_QUALITY, item.quality + delta);
      }
      continue;
    }

    const delta = isExpired(item) ? -2 : -1;
    item.quality = Math.max(0, item.quality + delta);
  }
}
