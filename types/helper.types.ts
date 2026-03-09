// type helper unwrap arrays
export type UnwrapArray<T> = T extends Array<infer Inner> ? UnwrapArray<Inner> : T


// auto complete for string literals
export type AutoComplete<T extends string>  = T | (string & {})


const plans = ['free', 'pro', 'enterprise'] as const
export type Plan = AutoComplete<typeof plans[number]>

 
