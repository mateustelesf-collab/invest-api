import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum InvestmentCategory {
  STOCK = 'STOCK',
  FII = 'FII',
  CRYPTO = 'CRYPTO',
  BOND = 'BOND',
  OTHER = 'OTHER',
}

@Entity('investments')
export class Investment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id' })
  userId: string;

  @ManyToOne(() => User, (user) => user.investments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 20 })
  symbol: string;

  @Column({
    type: 'enum',
    enum: InvestmentCategory,
    default: InvestmentCategory.OTHER,
  })
  category: InvestmentCategory;

  @Column({ type: 'decimal', precision: 14, scale: 4 })
  quantity: string;

  @Column({ name: 'average_price', type: 'decimal', precision: 14, scale: 2 })
  averagePrice: string;

  @Column({ name: 'target_price', type: 'decimal', precision: 14, scale: 2, nullable: true })
  targetPrice?: string | null;

  @Column({ type: 'text', nullable: true })
  notes?: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
