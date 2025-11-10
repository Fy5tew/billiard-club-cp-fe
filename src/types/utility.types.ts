export type EnumValue<T extends Record<string, string | number>> = T[keyof T];
