export type QueryOptionsType = {
  where?: any;
  attributes?: any;
  include?: any;
  group?: any;
  order?: any;
  offset?: any;
  limit?: any;
  subQuery?: boolean;
  distinct?: boolean;
};
export type WherePotongKain = {
  no_lokasi?: any;
};
export type WhereMatangIsi = {
  no_lokasi?: any;
};
export type WhereBeratNeto = {
  berat_neto?: any;
  berat_bruto?: any;
  no_roll_label?: any;
};

export type WhereTransferStokDet = {
  no_kain?: any;
  no_roll_matang?: any;
};

export type WhereTransferStokIsi = {
  no_kain?: any;
  no_roll_matang?: any;
};
