import { randomUUID } from "crypto";

interface UserProps {
  name: string;
  email: string;
  password: string;
  subscriptionPlan?: "basic" | "premium";
  memberships?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export class User implements UserProps {
  private readonly _id: string;
  private props: UserProps;

  constructor(props: UserProps, id?: string) {
    this._id = id ?? randomUUID();
    this.props = {
      subscriptionPlan: "basic",
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt ?? new Date(),
      ...props,
    };
  }
  get id() {
    return this._id;
  }
  get name() {
    return this.props.name;
  }
  get email() {
    return this.props.email;
  }
  get password() {
    return this.props.password;
  }
  get subscriptionPlan() {
    return this.props.subscriptionPlan;
  }
  get memberships() {
    return this.props.memberships;
  }
  get createdAt() {
    return this.props.createdAt;
  }
  get updatedAt() {
    return this.props.updatedAt;
  }
}
