import { randomUUID } from "crypto";

interface MembershipProps {
  userId: string;
  schoolId: string[];
  role: "student" | "teacher" | "manager";
  price?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Membership implements MembershipProps {
  private readonly _id: string;
  private props: MembershipProps;

  constructor(props: MembershipProps, id?: string) {
    this._id = id ?? randomUUID();
    this.props = {
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt ?? new Date(),
      ...props,
    };
  }
  get id() {
    return this._id;
  }
  get userId() {
    return this.props.userId;
  }
  get schoolId() {
    return this.props.schoolId;
  }
  get role() {
    return this.props.role;
  }
  get price() {
    return this.props.price;
  }
  get createdAt() {
    return this.props.createdAt;
  }
  get updatedAt() {
    return this.props.updatedAt;
  }
}
