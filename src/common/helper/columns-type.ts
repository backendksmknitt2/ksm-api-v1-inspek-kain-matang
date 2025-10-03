import _ from 'lodash';

export class ColumnsType {
  readonly columns: any;
  constructor(arrayModel, arrayData, excludeColumns, name: 'detail_po' | 'transfer_stok' | 'user') {
    this.columns = this.getColumns(arrayModel, arrayData, excludeColumns, name);
  }

  private TransferStokDefault = {
    no_transfer_stok: '',
    tanggal_kirim: '',
    dari: '',
    ke: '',
    supir: '',
    angkutan: '',
    keterangan: '',
    no_data: '',
    jenis_kain: '',
    warna_kain: '',
    keterangan_batal: '',
    status: '',
  };

  private UserDefault = {
    nik: '',
    barcode: 0,
  };

  private DetailPODefault = {
    no_kp: '',
    no_po_fu: '',
    jenis_kain: '',
    nama_warna: '',
    no_pallet: '',
    no_lokasi: '',
    jumlah_item: 0,
    status_berat: '',
    berat_neto: 0.0,
    berat_bruto: 0.0,
    no_roll_label: '',
  };

  private nameMadels = {
    detail_po: this.DetailPODefault,
    transfer_stok: this.TransferStokDefault,
    user: this.UserDefault,
  };
  private getColumns = (arrayAttributes, dataColumns, excludeColumns, name) => {
    const resultDataColumns = dataColumns?.length ? Object.keys(dataColumns[0]) : Object.keys(this.nameMadels[name]);
    const arrayColumns = _.map(arrayAttributes, (idx) => {
      return Object.values(idx.tableAttributes);
    });
    // const withoutExcludeColumns = _.filter(arrayColumns, (idx) => _.find(excludeColumns, (ix) => ix !== idx.field));
    const arrayDataDecimal = ['DECIMAL', 'DOUBLE PRECISION'];
    const joinArrayColumns = _.map(_.flatten(arrayColumns), (idx: any) => {
      return {
        fieldName: idx.fieldName,
        dataType: arrayDataDecimal.includes(idx.type.constructor.key) ? 'DECIMAL' : idx.type.constructor.key,
        decimalComma: idx.type.constructor.key === 'DECIMAL' ? idx.type?.options?.scale : undefined,
      };
    });
    const joinArrayColumns_ = joinArrayColumns.filter((x) => !excludeColumns.includes(x.fieldName));
    const filterArrayColumns = _.filter(joinArrayColumns_, (idx) =>
      _.find(resultDataColumns, (ix) => {
        return ix === idx.fieldName;
      })
    );
    const reduceArrayColumns = Object.values(
      _.reduce(
        filterArrayColumns,
        (a, v: any) => {
          if (a[v.fieldName]) {
          } else {
            a[v.fieldName] = v;
          }
          return a;
        },
        {}
      )
    );
    const columnsResult = _.map(reduceArrayColumns, (idx: any) => {
      idx.index = _.findIndex(
        resultDataColumns,
        (e) => {
          return e === idx.fieldName;
        },
        0
      );
      return idx;
    });
    return _.sortBy(columnsResult, (e) => {
      return e.index;
    });
  };
}
