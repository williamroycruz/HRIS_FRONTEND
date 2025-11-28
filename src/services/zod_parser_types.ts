import { SelectProps } from "primevue/select";

type ClassValue = string;

export type FieldMeta = (
  | {
      dontRender: true;
    }
  | {
      dontRender?: false;
      name: string;
      inputType: "select";
      options: string | ({ name: string; id: string | number } & any);
      class?: string;
      primeVueSelectProps?: SelectProps;
    }
  | {
      dontRender?: false;
      name: string;
      inputType: "text" | "number" | "date" | "dateRange" | "textarea";
      options?: never;
      class?: ClassValue;
    }
  | {
      dontRender?: false;
      name: string;
      inputType: "tabs";
      tabValueKey: string;
      tabValueName?: string;
      tabPanelSchema: string;
      class?: ClassValue;
    }
  | ({
      dontRender?: false;
      name: string;
      inputType: "list-of-key-value";
      class?: ClassValue;
    } & (
      | { keyKey: string; keyKeyCallback?: never }
      | { keyKeyCallback: string; keyKey?: never }
    ) & (
      | { valueKey: string; valueKeyCallback?: never }
      | { valueKeyCallback: string; valueKey?: never }
    ))
) & {
  parentDivClass?: string;
  order?: number;
  disabled?: boolean | string | ((x: any) => boolean);
  hidden?: boolean | string | ((x: any) => boolean);
  display_only?: boolean | string | ((x: any) => boolean);
};
