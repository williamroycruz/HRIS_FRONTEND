export const tooltipPT  =  (bgclass?: string, arrowclass?: string) => { //bg params only for now, but can modify if necessary; Also somehow cannot use in TableList v-tooltip, leading to infinite 
    return {
        pt: {
            root:{class:`max-w-min`},
            arrow: {class:`!bg-transparent ${arrowclass}`},
            text: `${bgclass ?? '!bg-sky-100'} text-black text-xs whitespace-nowrap `
        }
    }
}