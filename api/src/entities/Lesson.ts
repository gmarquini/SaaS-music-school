import { randomUUID } from "crypto";

interface LessonProps {
  name: string;
  price: number;
  teacherId: string;
  schoolId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Lesson implements LessonProps {
  private readonly _id: string;
  private props: LessonProps;

  constructor(props: LessonProps, id?: string) {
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
  get price() {
    return this.props.price;
  }
  get teacherId() {
    return this.props.teacherId;
  }
  get schoolId() {
    return this.props.schoolId;
  }
  get createdAt() {
    return this.props.createdAt;
  }
  get updatedAt() {
    return this.props.updatedAt;
  }
}
