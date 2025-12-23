export interface NumberItem {
  key: string;
  number: string;
  status: "Active" | "Inactive" | "Pending";
  create_date: string;
  agent: string;
}

export interface TwilioNumber {
  sid?: string;
  phone_number: string;
  friendly_name?: string;
  price?: number;
}

export interface AvailableNumber {
  friendly_name: string;
  phone_number: string;
  lata: string | null;
  locality: string | null;
  rate_center: string | null;
  latitude: number | null;
  longitude: number | null;
  region: string | null;
  postal_code: string | null;
  iso_country: string;
  address_requirements: string;
  beta: boolean;
  capabilities: {
    MMS: boolean;
    SMS: boolean;
    voice: boolean;
  };
  price: number;
}

export interface AvailableNumberData {
  data: AvailableNumber[];
}

export interface ExistTwilioNumber {
  id: string;
  phone_number: string;
  friendly_name: string;
  verified: boolean;
}

export interface AvailableDataNumber {
  data: ExistTwilioNumber[];
}

export interface CountryItem {
  country: string;
  country_code: string;
}

export interface CountryKeyValue {
  status: string;
  status_code: number;
  message: string;
  data: CountryItem[];
}
