import { randomUUID } from "crypto";

interface SchoolProps {
  name: string;
  rooms: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export class School implements SchoolProps {
  private readonly _id: string;
  private props: SchoolProps;

  constructor(props: SchoolProps, id?: string) {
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
  get name() {
    return this.props.name;
  }
  get rooms() {
    return this.props.rooms;
  }
  get createdAt() {
    return this.props.createdAt;
  }
  get updatedAt() {
    return this.props.updatedAt;
  }
}
