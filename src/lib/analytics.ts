declare function gtag(...args: unknown[]): void;

function track(event: string, params?: Record<string, unknown>) {
  if (typeof gtag === "undefined") return;
  gtag("event", event, params);
}

export interface AnalyticsItem {
  item_name: string;
  price?: number;
  quantity?: number;
}

export const analytics = {
  whatsappClick: (source: string) => track("whatsapp_click", { source }),

  addToCart: (plantName: string, price = 0) =>
    track("add_to_cart", {
      currency: "PEN",
      value: price,
      items: [{ item_name: plantName, price, quantity: 1 }],
    }),

  beginCheckout: (total: number, items: AnalyticsItem[]) =>
    track("begin_checkout", { currency: "PEN", value: total, items }),

  viewProduct: (plantName: string, price?: number) =>
    track("view_item", {
      currency: "PEN",
      value: price ?? 0,
      items: [{ item_name: plantName, price }],
    }),
};
