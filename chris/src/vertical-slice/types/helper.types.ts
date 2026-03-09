export type StrictOmit<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P]
}

export type Prettify<T> = {
  [K in keyof T]: T[K]
} & {}
