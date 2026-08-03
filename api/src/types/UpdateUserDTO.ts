export abstract class UpdateUserDTO {
  abstract name?: string;
  abstract email: string;
  abstract password?: string;
  abstract subscriptionPlan?: "basic" | "premium";
}
