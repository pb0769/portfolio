export const limits = { name: 100, email: 254, subject: 160, message: 4000 };
type Field = keyof typeof limits;
type Message = Record<Field, string>;

export function validateMessage(input: unknown):
  | { data: Message }
  | { field: Field; error: string } {
  const values = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const data = {} as Message;
  for (const field of Object.keys(limits) as Field[]) {
    const raw = values[field];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) return { field, error: "Please enter your " + field + "." };
    if (value.length > limits[field]) {
      return { field, error: "Please shorten your " + field + "." };
    }
    if (field !== "message" && /[\x00-\x1f\x7f]/.test(value)) {
      return { field, error: "Use a single line for your " + field + "." };
    }
    data[field] = value;
  }
  const [local, domain] = data.email.split("@");
  if (!/^[a-z0-9.!#$%&'*+/=?^_{|}~-]+@[a-z0-9.-]+\.[a-z]{2,63}$/i.test(data.email)
    || local.length > 64 || local.startsWith(".") || local.endsWith(".")
    || local.includes("..") || domain.split(".").some(s => !s || s.length > 63 || s.startsWith("-") || s.endsWith("-"))) {
    return { field: "email", error: "Please enter a valid email address." };
  }
  return { data };
}
