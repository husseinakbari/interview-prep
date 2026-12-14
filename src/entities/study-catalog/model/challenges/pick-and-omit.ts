export type MyPick<T, K extends keyof T> = {
  [P in K]: T[P]
}

export type MyOmit<T, K extends PropertyKey> = MyPick<T, Exclude<keyof T, K>>
