export type DiscoveryFilters = {
  query: string;
  onlyPreorder: boolean;
  nearMetro: boolean;
};

export const defaultDiscoveryFilters: DiscoveryFilters = {
  query: '',
  onlyPreorder: true,
  nearMetro: false,
};
