import 'zod'

declare module 'zod' {
    interface ZodTypeDef {
        meta?: Record<string, any>;
    }
}