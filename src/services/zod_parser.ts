import { ZodObject, ZodRawShape, ZodTypeAny } from "zod";
import { FieldMeta } from "./zod_parser_types";
export function extractZodMeta<T extends ZodRawShape>(schema: ZodObject<T>): Record<keyof T, FieldMeta> {
  if (!schema || !('shape' in schema)) return {test: 1};
  const shape = schema.shape;

  return Object.fromEntries(
    Object.entries(shape).map(([key, value]) => {
      const base = (value as ZodTypeAny)._def.innerType ?? value;
      let meta: unknown = {};
      if (base.description) {
        try {
          meta = JSON.parse(base.description);
        } catch {
          meta = { description: base.description };
        }
      }
      return [key, meta];
    })
  ) as Record<keyof T, FieldMeta>;
}



export function meta(meta: FieldMeta) : string {
    return JSON.stringify(meta)
}