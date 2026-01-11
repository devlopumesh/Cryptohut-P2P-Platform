import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('merchants')
export class Merchant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  walletAddress: string;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  inrtEarnings: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  usdtEarnings: number;

  @Column({ type: 'decimal', precision: 3, scale: 1, default: 0 })
  rating: number;

  @Column({ default: 0 })
  completedTrades: number;

  @Column({ default: 'merchant' })
  role: string;

  @Column({ default: false })
  isVerified: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

export default Merchant;