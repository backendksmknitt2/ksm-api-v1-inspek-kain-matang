import { AutoIncrement, Column, Model, PrimaryKey, Table } from 'sequelize-typescript';

@Table({
  tableName: 'basic_appname_relation',
})
export class BasicAppnameRelation extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column
  id: number;

  @Column
  basic_appname_id: string;

  @Column
  basic_appname_parent_id: string;
}
