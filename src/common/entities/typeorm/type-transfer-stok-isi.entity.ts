import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  name: 'tbl_transfer_stok_isi',
})
export class TypeTransferStokIsi {
  @PrimaryGeneratedColumn()
  id_isi: number;

  @Column()
  no_transfer_stok: string;

  @Column()
  id_detail: string;

  @Column()
  no_kain: number;

  @Column()
  no_roll_matang: string;

  @Column()
  status: string;
}
