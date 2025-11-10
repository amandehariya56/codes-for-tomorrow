import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";

export class Attendance extends Model {
  public id!: number;
  public employeeId!: number;
  public date!: Date;
  public hoursWorked!: number;
}

Attendance.init( 
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    hoursWorked: { type: DataTypes.FLOAT, allowNull: false },
  },
  { sequelize, tableName: "attendance" }
);
