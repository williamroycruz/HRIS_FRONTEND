/*
|--------------------------------------------------------------------------
| TableList
|--------------------------------------------------------------------------
| :values                                                   / Your array of objects /
| :cols                                                     / Array of objects that will tell how TableList maps the data, see below /
| :rows                                                     / Number of rows to be displayed at a time /
| :filterable = "true"                                      / Allows filter fields to be displayed, as long as filter key exists on your col object /
| :reflectContains= "true | [true, any[]]"                  / Use this property if you have some sort of functionality that displays items part of your selected array immediately. Default uses props.values, but you can also supply your own array.
| :selectable = "true"                                      / Allows checkboxes to be displayed /
|  @retrieveSelected="(n)=> myArray = n "                   / Emit from TableList to get selected data used in tandem with :selectable prop; myArray refers to the variable you want to store
|  @returnAction = "(r) => resolveAction(functions, r)"     /Emit from TableList used in tandem with import `resolveAction` when referring to cols with actions that have events to be handled. 
|
*/
const cols = [
    {
        field:'name',                                                       /* Key of your object to assign to column; Data to display */
        header: 'Name',                                                     /* Column Text */
        sortable: true,                                                     /* Whether to allow sorting of column */
        dateFormat: 'MM d, yy',                                              /* Optional key if data binded is date || 'mm/dd/yy', 'dd/mm/yy', 'yy/mm/dd', 'MM d, yy' */
        /*
        |--------------------------------------------------------------------------
        | filter
        |--------------------------------------------------------------------------
        | type: 'text', 'dropdown', 'date' | Certain keys should exist depending on chosen filter type
        |    dropdown:
        |        options: []     Array of options (Primitive or Objects) Note: Search Filter only works for Objects as it needs the optionLabel from PrimeVue
        |        optionLabel:    Required if Objects | Key of Object you want to display after selection
        |        optionValue:    Required if Objects | Value of Object you want to use
        |    
        |        
        */
        filter:{               
            type:'text'
        },

        /* 
        |--------------------------------------------------------------------------
        | actions
        |--------------------------------------------------------------------------
        | If you plan to use the data assigned of field and want to have some sort of interactivity with it, use the actions key
        |
        | Select
        |   - options parameter is very important, and this could either be a string that would be used to access a property of your object that has an array as its options
        |    or you could provide your own array itself 
        |    (Regardless, however, make sure you declare optionLabel and optionValue if your array has objects)
        |
        |    {
        |       type: 'select',
        |       model: 'string'     Key inside your object where your would want to store/replace chosen value on dropdown
        |       options: 'string' : [1,2,3] || [{key: value, key: value}]
        |       optionLabel: value,
        |       optionValue: value
        |    }
        |
        |
        |
        |
        |
        |
        |
        |
        |
        |
        */
        actions:[
            {
                type:'button',
                label:()=>{return 'Modified Button Label'},
                icon:'pi pi-search',
                size: 'small',
            },
        ]
    },
];
