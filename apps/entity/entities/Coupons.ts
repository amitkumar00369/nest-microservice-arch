import {Column,Entity,Index,JoinColumn,ManyToOne,PrimaryGeneratedColumn} from "typeorm";
import {Modules} from './Modules'


@Index("coupons_code_unique",["code",],{ unique:true })
@Index("coupons_module_id_foreign",["moduleId",],{  })
@Entity("coupons" ,{schema:"sindbad_db" } )
export  class Coupons {

@PrimaryGeneratedColumn({ type:"bigint", name:"id",unsigned:true })
id:string;

@Column("varchar",{ name:"title",nullable:true,length:191 })
title:string | null;

@Column("varchar",{ name:"code",nullable:true,unique:true,length:100 })
code:string | null;

@Column("date",{ name:"start_date",nullable:true })
startDate:string | null;

@Column("date",{ name:"expire_date",nullable:true })
expireDate:string | null;

@Column("decimal",{ name:"min_purchase",precision:24,scale:2,default: () => "'0.00'", })
minPurchase:string;

@Column("decimal",{ name:"max_discount",precision:24,scale:2,default: () => "'0.00'", })
maxDiscount:string;

@Column("decimal",{ name:"discount",precision:24,scale:2,default: () => "'0.00'", })
discount:string;

@Column("varchar",{ name:"discount_type",length:15,default: () => "'percentage'", })
discountType:string;

@Column("varchar",{ name:"coupon_type",length:255,default: () => "'default'", })
couponType:string;

@Column("int",{ name:"limit",nullable:true })
limit:number | null;

@Column("tinyint",{ name:"status",width:1,default: () => "'1'", })
status:boolean;

@Column("timestamp",{ name:"created_at",nullable:true })
createdAt:Date | null;

@Column("timestamp",{ name:"updated_at",nullable:true })
updatedAt:Date | null;

@Column("varchar",{ name:"data",nullable:true,length:255 })
data:string | null;

@Column("bigint",{ name:"total_uses",nullable:true,default: () => "'0'", })
totalUses:string | null;

@Column("bigint",{ name:"module_id",unsigned:true })
moduleId:string;

@Column("varchar",{ name:"created_by",nullable:true,length:50,default: () => "'admin'", })
createdBy:string | null;

@Column("varchar",{ name:"customer_id",nullable:true,length:255,default: () => "'["all"]'", })
customerId:string | null;

@Column("varchar",{ name:"slug",nullable:true,length:255 })
slug:string | null;

@Column("bigint",{ name:"store_id",nullable:true,unsigned:true })
storeId:string | null;

@ManyToOne(()=>Modules,modules=>modules.coupons,{ onDelete:"NO ACTION",onUpdate:"NO ACTION" })
@JoinColumn([{ name: "module_id", referencedColumnName: "id" },
])

module:Modules;

}
