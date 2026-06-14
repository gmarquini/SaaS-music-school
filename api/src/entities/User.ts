import { randomUUID } from "crypto";

interface UserProps {
  name: string;
  email: string;
  password: string;
}

export class User implements UserProps {
  private props: UserProps;
  private readonly _id: string;

  constructor(props: UserProps, id?: string) {
    this.props = props;
    this._id = id ?? randomUUID();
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
}
