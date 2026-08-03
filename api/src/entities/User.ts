import { UpdateUserDTO } from "@/types/UpdateUserDTO";
import { randomUUID } from "crypto";

interface UserProps {
  name: string;
  email: string;
  password: string;
  subscriptionPlan?: "basic" | "premium";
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
  get createdAt() {
    return this.props.createdAt;
  }
  get updatedAt() {
    return this.props.updatedAt;
  }

  update(data: UpdateUserDTO) {
    if (data.name !== undefined) {
      this.props.name = data.name;
    }
    if (data.email !== undefined) {
      this.props.email = data.email;
    }
    if (data.password !== undefined) {
      this.props.password = data.password;
    }
    if (data.subscriptionPlan !== undefined) {
      this.props.subscriptionPlan = data.subscriptionPlan;
    }
    this.props.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      subscriptionPlan: this.subscriptionPlan,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
