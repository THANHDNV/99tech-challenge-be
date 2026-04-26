import { Column, Entity } from "typeorm";

@Entity({ name: "todos" })
export class TodoModel {
  @Column({ type: "uuid", primary: true, generated: "uuid" })
  id: String;

  @Column({ type: "varchar", length: 255 })
  title: String;

  @Column({ type: "text" })
  description: String;

  @Column({ type: "boolean", default: false })
  isComplete: Boolean;

  @Column({ type: "datetime", default: () => "CURRENT_TIMESTAMP" })
  createdAt: Date;

  @Column({ type: "datetime", default: () => "CURRENT_TIMESTAMP" })
  updatedAt: Date;
}
