import { describe, it, expect, beforeEach } from "vitest";
import { Item, items, updateQuality } from "./gilded-rose.js";

describe("array initialization", () => {
  it("should contain no non-Item elements at init", () => {
    expect(items.every((item) => item instanceof Item)).toBe(true);
  });
});

describe("Gilded Rose", () => {
  beforeEach(() => {
    items.length = 0;
  });

  it("should degrade quality and sellIn of a normal item", () => {
    items.push(new Item("Elixir of the Mongoose", 5, 7));

    updateQuality();

    expect(items[0].sellIn).toBe(4);
    expect(items[0].quality).toBe(6);
  });

  it("should degrade quality twice as fast after sell date", () => {
    items.push(new Item("Elixir of the Mongoose", 0, 7));

    updateQuality();

    expect(items[0].sellIn).toBe(-1);
    expect(items[0].quality).toBe(5);
  });

  it("should not allow quality to go negative", () => {
    items.push(new Item("Elixir of the Mongoose", 5, 0));

    updateQuality();

    expect(items[0].quality).toBe(0);
  });

  it("should increase Aged Brie quality over time", () => {
    items.push(new Item("Aged Brie", 5, 10));

    updateQuality();

    expect(items[0].sellIn).toBe(4);
    expect(items[0].quality).toBe(11);
  });

  it("should increase Aged Brie quality twice as fast after sell date", () => {
    items.push(new Item("Aged Brie", 0, 10));

    updateQuality();

    expect(items[0].sellIn).toBe(-1);
    expect(items[0].quality).toBe(12);
  });

  it("should not increase quality above 50", () => {
    items.push(new Item("Aged Brie", 5, 50));

    updateQuality();

    expect(items[0].quality).toBe(50);
  });

  it("should not change Sulfuras", () => {
    items.push(new Item("Sulfuras, Hand of Ragnaros", 5, 80));

    updateQuality();

    expect(items[0].sellIn).toBe(5);
    expect(items[0].quality).toBe(80);
  });

  it("should increase Backstage passes quality", () => {
    items.push(
      new Item("Backstage passes to a TAFKAL80ETC concert", 15, 10),
    );

    updateQuality();

    expect(items[0].quality).toBe(11);
  });

  it("should increase Backstage passes quality by 2 when 10 days or less", () => {
    items.push(
      new Item("Backstage passes to a TAFKAL80ETC concert", 10, 10),
    );

    updateQuality();

    expect(items[0].quality).toBe(12);
  });

  it("should increase Backstage passes quality by 3 when 5 days or less", () => {
    items.push(
      new Item("Backstage passes to a TAFKAL80ETC concert", 5, 10),
    );

    updateQuality();

    expect(items[0].quality).toBe(13);
  });

  it("should drop Backstage passes quality to 0 after concert", () => {
    items.push(
      new Item("Backstage passes to a TAFKAL80ETC concert", 0, 10),
    );

    updateQuality();

    expect(items[0].quality).toBe(0);
  });
});

describe("boundary conditions", () => {
  beforeEach(() => {
    items.length = 0;
  });

  it("should not go below 0 quality past sell date", () => {
    items.push(new Item("Elixir of the Mongoose", 0, 0));
    updateQuality();
    expect(items[0].quality).toBe(0);
  });

  it("should add +1 to Backstage passes when sellIn is exactly 11", () => {
    items.push(
      new Item("Backstage passes to a TAFKAL80ETC concert", 11, 20),
    );
    updateQuality();
    expect(items[0].quality).toBe(21);
  });

  it("should add +2 to Backstage passes when sellIn is exactly 6", () => {
    items.push(
      new Item("Backstage passes to a TAFKAL80ETC concert", 6, 20),
    );
    updateQuality();
    expect(items[0].quality).toBe(22);
  });

  it("should treat empty string name as a normal item", () => {
    items.push(new Item("", 0, 10));
    updateQuality();
    expect(items[0].sellIn).toBe(-1);
    expect(items[0].quality).toBe(8);
  });

  it("should use single decrement for Aged Brie at sellIn=1", () => {
    items.push(new Item("Aged Brie", 1, 10));
    updateQuality();
    expect(items[0].quality).toBe(11);
  });

  it("should apply Backstage normal logic at sellIn=1 (sellIn becomes 0, not expired)", () => {
    items.push(
      new Item("Backstage passes to a TAFKAL80ETC concert", 1, 10),
    );
    updateQuality();
    expect(items[0].sellIn).toBe(0);
    expect(items[0].quality).toBe(13);
  });

  it("should use single decrement for normal items at sellIn=1", () => {
    items.push(new Item("Elixir of the Mongoose", 1, 10));
    updateQuality();
    expect(items[0].sellIn).toBe(0);
    expect(items[0].quality).toBe(9);
  });
});
