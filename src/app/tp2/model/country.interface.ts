// acceptedCurrencies pilote la validité du choix de monnaie dans linkedSignal.
export interface Country {
  name: string;
  defaultCurrency: string;
  acceptedCurrencies: string[];
}
