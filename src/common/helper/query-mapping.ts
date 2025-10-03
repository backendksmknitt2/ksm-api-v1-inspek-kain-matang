import _, { filter } from 'lodash';
import { Op } from 'sequelize';
import { Brackets, Like } from 'typeorm';
interface FieldOptions {
  is?: string;
  not?: string;
  in?: string;
  not_in?: string;
  lt?: string;
  lte?: string;
  gt?: string;
  gte?: string;
  contains?: string;
  not_contains?: string;
  starts_with?: string;
  not_starts_with?: string;
  ends_with?: string;
  not_ends_with?: string;
}

interface Fields {
  no_po_toko?: FieldOptions;
  nama_warna?: FieldOptions;
  jenis_kain?: FieldOptions;
  no_kp?: FieldOptions;
}

interface Where extends Fields {
  OR?: Fields[];
  // AND?: Fields[];
  AND: Fields[];
}
export class QueryMapping {
  readonly queryWhere: any;
  constructor(filter, isType, attributes) {
    this.queryWhere = this.filterMapping(filter, isType, attributes);
  }

  private filterMapping(query, isType: true | false, attributes): any {
    const { filter } = query;
    if (!filter) return isType ? isType : [];
    const arrFilter = filter?.split(',') ?? [];
    // exclude
    const attrFaktur = [];
    const a = _.filter(arrFilter, (idx) => !_.some(attrFaktur, (val) => val === idx.split('~')[0]));
    const b = !isType ? this.mapping(a, attributes ?? null) : this.filterMappingType(isType, a, attributes);
    return b;
  }

  private filterMappingType(query, where, fieldNames): any {
    if (!where) {
      return query;
    }
    where = {
      AND: where,
    };

    Object.keys(where).forEach((key) => {
      if (key === 'OR') {
        query.andWhere(
          new Brackets((qb) =>
            where[key]!.map((queryArray) => {
              this.mappingType(qb, queryArray, 'orWhere', fieldNames);
            })
          )
        );
      } else if (key === 'AND') {
        const filters = where[key].filter((x) => {
          let a = x.split('~')[0];
          if (a === 'jumlah_item') return x;
        });
        if (filters.length > 0) {
          const a = this.mappingType(query, filters[0].split('~'), 'andHaving', fieldNames);
        }
        query.andWhere(
          new Brackets((qb) =>
            where[key]!.map((queryArray) => {
              if (queryArray.split('~')[0] !== 'jumlah_item')
                this.mappingType(qb, queryArray.split('~'), 'andWhere', fieldNames);
            })
          )
        );
      }
    });
    return query;
  }

  private mappingType(query, where: Where, andOr: 'andWhere' | 'orWhere' | 'andHaving', fieldNames): any {
    const whereArgs = Object.values(where);
    const whereAs = [];
    whereAs.push({
      fieldName: whereArgs[0],
      filters: { operation: whereArgs[1], value: whereArgs[2] },
    });
    whereAs.map((whereArg) => {
      let { fieldName, filters } = whereArg;
      let newFieldName = this.parseFieldName(fieldName, fieldNames);
      // const ops = Object.keys(filters);
      const operation = filters.operation;
      const value = filters.value;
      // ops.map((parameters) => {
      switch (operation) {
        case 'eq': {
          query[andOr](`${newFieldName} = :${fieldName}`, { [fieldName]: value });
          break;
        }
        case 'not': {
          query[andOr](`${newFieldName} != :${fieldName}`, { [fieldName]: value });
          break;
        }
        case 'in': {
          query[andOr](`${newFieldName} IN :${fieldName}`, { [fieldName]: value });
          break;
        }
        case 'not_in': {
          query[andOr](`${newFieldName} NOT IN :${fieldName}`, {
            [fieldName]: value,
          });
          break;
        }
        case 'lt': {
          query[andOr](`${newFieldName} < :${fieldName}`, { [fieldName]: value });
          break;
        }
        case 'lte': {
          query[andOr](`${newFieldName} <= :${fieldName}`, { [fieldName]: value });
          break;
        }
        case 'gt': {
          query[andOr](`${newFieldName} > :${fieldName}`, { [fieldName]: value });
          break;
        }
        case 'gte': {
          query[andOr](`${newFieldName} >= :${fieldName}`, { [fieldName]: value });
          break;
        }
        case 'contains': {
          query[andOr](`${newFieldName} LIKE :${fieldName}`, {
            [fieldName]: `%${value}%`,
          });
          break;
        }
        case 'not_contains': {
          query[andOr](`${newFieldName} NOT LIKE :${fieldName}`, {
            [fieldName]: `%${value}%`,
          });
          break;
        }
        case 'starts_with': {
          query[andOr](`${newFieldName} ILIKE :${fieldName}`, {
            [fieldName]: `${value}%`,
          });
          break;
        }
        case 'not_starts_with': {
          query[andOr](`${newFieldName} NOT ILIKE :${fieldName}`, {
            [fieldName]: `${value}%`,
          });
          break;
        }
        case 'ends_with': {
          query[andOr](`${newFieldName} ILIKE :${fieldName}`, {
            [fieldName]: `%${value}`,
          });
          break;
        }
        case 'not_ends_with': {
          query[andOr](`${newFieldName} ILIKE :${fieldName}`, {
            [fieldName]: `%${value}`,
          });
          break;
        }
        default: {
          break;
        }
      }
      // });
    });
    return query;
  }

  private mapping(filter, attributes?): any {
    const obj = _.map(filter, (idx) => {
      const arrIdx = idx.split('~');
      // const attributes = attrs.find((x) => x.fieldName === arrIdx[0]);
      // if (!attributes) return;
      // fieldName = `${attributes?.tableName}.${attributes?.fieldName}`;
      if (arrIdx[1] === 'empty') {
        arrIdx[1] = 'is';
        arrIdx[2] = null;
      }
      if (arrIdx[1] === 'notEmpty') {
        arrIdx[1] = 'not';
        arrIdx[2] = null;
      }
      if (arrIdx[1] === 'contains') {
        arrIdx[1] = 'like';
        arrIdx[2] = `%${arrIdx[2]}%`;
      }
      if (arrIdx[1] === 'notContains') {
        arrIdx[1] = 'notLike';
        arrIdx[2] = `%${arrIdx[2]}%`;
      }
      if (arrIdx[1] === 'neq') {
        arrIdx[1] = 'ne';
      }
      if (arrIdx[1] === 'neq') {
        arrIdx[1] = 'ne';
      }
      if (arrIdx[1] === 'inrange') {
        arrIdx[1] = 'between';
        arrIdx[2] = arrIdx[2].split(';');
      }
      if (arrIdx[1] === 'notinrange') {
        arrIdx[1] = 'notBetween';
        arrIdx[2] = arrIdx[2].split(';');
      }
      if (arrIdx[1] === 'in' || arrIdx[1] === 'notIn') {
        arrIdx[2] = arrIdx[2].split(';');
      }
      return {
        [arrIdx[0]]:
          typeof attributes === 'string' && arrIdx[0] === attributes
            ? {
                operator: Op[arrIdx[1]],
                value: arrIdx[2],
              }
            : {
                [Op[arrIdx[1]]]: arrIdx[2],
              },
      };
    });
    const newObj = Array.isArray(attributes)
      ? _.filter(obj, (idx) => {
          return _.some(attributes, (ix) => ix === Object.keys(idx)[0]);
        })
      : typeof attributes === 'string' && _.some(obj, (idx) => Object.keys(idx)[0] === attributes)
      ? _.find(obj, (idx) => Object.keys(idx)[0] === attributes)?.[attributes]
      : obj;

    return filter?.length && filter[0] !== '' ? newObj : [];
  }

  private parseFieldName(fieldName, parameters) {
    let check = parameters.find((x) => x.fieldName === fieldName);
    if (check) {
      fieldName = `${check.tableName}.${check.fieldName}`;
    }
    return fieldName;
  }
}
