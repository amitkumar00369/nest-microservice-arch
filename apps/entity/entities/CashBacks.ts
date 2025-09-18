import {Column,Entity,PrimaryGeneratedColumn} from "typeorm";


@Entity("cash_backs" ,{schema:"sindbad_db" } )
export  class CashBacks {

@PrimaryGeneratedColumn({ type:"bigint", name:"id",unsigned:true })
id:string;

@Column("varchar",{ name:"title",length:255 })
title:string;

@Column("varchar",{ name:"customer_id",nullable:true,length:255,default: () => "'["all"]'", })
customerId:string | null;

@Column("varchar",{ name:"cashback_type",length:255 })
cashbackType:string;

@Column("int",{ name:"same_user_limit",default: () => "'1'", })
sameUserLimit:number;

@Column("int",{ name:"total_used",default: () => "'0'", })
totalUsed:number;

@Column("double",{ name:"cashback_amount",precision:23,scale:3,default: () => "'0.000'", })
cashbackAmount:number;

@Column("double",{ name:"min_purchase",precision:23,scale:3,default: () => "'0.000'", })
minPurchase:number;

@Column("double",{ name:"max_discount",precision:23,scale:3,default: () => "'0.000'", })
maxDiscount:number;

@Column("date",{ name:"start_date",nullable:true })
startDate:string | null;

@Column("date",{ name:"end_date",nullable:true })
endDate:string | null;

@Column("tinyint",{ name:"status",width:1,default: () => "'1'", })
status:boolean;

@Column("timestamp",{ name:"created_at",nullable:true })
createdAt:Date | null;

@Column("timestamp",{ name:"updated_at",nullable:true })
updatedAt:Date | null;

}
