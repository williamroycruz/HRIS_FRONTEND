/*
|--------------------------------------------------------------------------
| Tablelist action resolver; sample of triple parameters in ModulesAccess.vue, typically when in a v-for
|--------------------------------------------------------------------------
*/

export const resolveAction = async(functions: object, method: object, params: any = null) =>{
    const [[key, value]] = Object.entries(method);
    return await (functions[key as keyof typeof functions]        as (obj: any, params?: any) => Promise<any>)(value, params);
}

