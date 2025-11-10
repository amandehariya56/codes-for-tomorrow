import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";

export class Employee extends Model {
  public id!: number;
  public name!: string;
  public email!: string;
  public basicSalary!: number;
  public hra!: number;
  public allowances!: number;
}

Employee.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true },
    basicSalary: { type: DataTypes.FLOAT, allowNull: false },
    hra: { type: DataTypes.FLOAT, defaultValue: 0 },
    allowances: { type: DataTypes.FLOAT, defaultValue: 0 },
  },
  { sequelize, tableName: "employees" }
);
