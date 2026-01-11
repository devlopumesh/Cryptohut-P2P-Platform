import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('tokens')
export class Token {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 50 })
  symbol: string;

  @Column({ type: 'decimal', precision: 30, scale: 8 })
  totalSupply: number;

  @Column({ type: 'decimal', precision: 30, scale: 8 })
  circulatingSupply: number;

  @Column({ type: 'decimal', precision: 18, scale: 8 })
  price: number;

  @Column({ type: 'decimal', precision: 30, scale: 2 })
  marketCap: number;

  @CreateDateColumn()
  createdAt: Date;
}

export default Token;