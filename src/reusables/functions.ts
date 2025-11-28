import {ref, watch} from 'vue'
import Cookies from "js-cookie";
import { JBLMGH_LOGO, PDF_LOGO , DOC_LOGO , PNG_LOGO , JPG_LOGO , CSV_LOGO , TXT_LOGO , PPT_LOGO  } from '@/images';

/*
|------------------
| General functions
|-----------------
*/

export const setCookie = (name: string, value: any, expiry: number = 3) => { Cookies.set(name, value, {expires: expiry}) }
export const getCookie = (name: string) : string | undefined =>{ return Cookies.get(name) }
export const removeCookie = (name: string): void =>{ return Cookies.remove(name) }

export const setLocalStorage = (name: string, value: any) => {
    localStorage.setItem(name, JSON.stringify(value));
};

export const getLocalStorage = (name: string) => {
    const data = localStorage.getItem(name);
    return data ? JSON.parse(data) : null;
};

export const removeLocalStorage = (key: string) => {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error("Error removing from localStorage:", error);
    }
}


export const capitalizeFirstLetters = (inputString: string): string => {
    return inputString
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

//what's the main difference from above?
export const capitalize = (str: string)=> {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export const returnManilaDate = (date: any) =>{
    let value = new Date(date)

    // Get the timezone offset for Asia/Manila
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        hour12: false,
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
    });

    const parts = formatter.formatToParts(value);

    // Extract the date and time components
    const year: any  = parts.find(part => part.type === 'year')?.value;
    const month: any = (parts.find(part => part.type === 'month')?.value as string | undefined);
    const monthIndex = month ? parseInt(month, 10) - 1 : 0; // Default to 0 if undefined
    const day: any = parts.find(part => part.type === 'day')?.value;
    const hour: any = parts.find(part => part.type === 'hour')?.value;
    const minute: any = parts.find(part => part.type === 'minute')?.value;
    const second: any = parts.find(part => part.type === 'second')?.value;

    if (year && month && day && hour && minute && second) {
        const manilaDate = new Date(
            parseInt(year, 10),
            monthIndex,
            parseInt(day, 10),
            parseInt(hour, 10),
            parseInt(minute, 10),
            parseInt(second, 10)
        );

        return manilaDate
    }

    return 'manilaDate error'
}

export const isDate = (data: any) =>{ 
    // Check if data is already a Date object and valid
    if (data instanceof Date && !isNaN(data.getTime())) {
        return true;
    }

    // Check if data is a date string in the formats YYYY-MM-DD or YYYY-MM-DD HH:MM:SS.sss
    const dateRegex = /^\d{4}-\d{2}-\d{2}(?: \d{2}:\d{2}:\d{2}(?:\.\d{1,3})?)?$/;
    if (typeof data === 'string' && dateRegex.test(data)) {
        const parsedDate = new Date(data);
        return !isNaN(parsedDate.getTime()); // Valid if getTime() is not NaN
    }

    // console.warn("Data is not a valid Date object:", data);
    return false;
}

export const formatDate = (value: any, dateFormat: string = 'mm/dd/yy') => {
    let newFormat: any = '';
 
    if(isDate(value)){
        let manilaDate: any = returnManilaDate(value)

        if(value !== undefined){
            switch (dateFormat) {
                case 'mm/dd/yy':{
             
                    // Get the month, day, and year
                    const month = (manilaDate.getMonth() + 1).toString().padStart(2, '0');
                    const day = manilaDate.getDate().toString().padStart(2, '0');
                    const year = manilaDate.getFullYear().toString().slice(-2);
        
                    // Format the date as mm/dd/yy
                    const formattedDate = `${month}/${day}/${year}`;
                    newFormat = formattedDate;
                }
                break;
            
                case 'dd/mm/yy':{
        
                    // Get the day, month, and year
                    const day = manilaDate.getDate().toString().padStart(2, '0');
                    const month = (manilaDate.getMonth() + 1).toString().padStart(2, '0');
                    const year = manilaDate.getFullYear().toString().slice(-2);
        
                    // Format the date as dd/mm/yy
                    const formattedDate = `${day}/${month}/${year}`;
                    newFormat = formattedDate;
                }
                break;
        
                case 'yy/mm/dd':{
                    // Get the year, month, and day
                    const year = manilaDate.getFullYear().toString().slice(-2);
                    const month = (manilaDate.getMonth() + 1).toString().padStart(2, '0');
                    const day = manilaDate.getDate().toString().padStart(2, '0');
        
                    // Format the date as yy/mm/dd
                    const formattedDate = `${year}/${month}/${day}`;
                    newFormat = formattedDate;
                }
                break;
    
                case 'MM d, yy':
                    const months = [
                        "January", "February", "March", "April", "May", "June",
                        "July", "August", "September", "October", "November", "December"
                    ];
    
                    // Extract the year, month, and day from the Date object
                    const year = manilaDate.getFullYear();
                    const month = months[manilaDate.getMonth()];
                    const day = manilaDate.getDate();
    
                    // Extract the hours and minutes from the Date object
                    let hours = manilaDate.getHours();
                    const minutes = manilaDate.getMinutes();
    
                    // Determine AM or PM suffix and convert hours to 12-hour format
                    const ampm = hours >= 12 ? 'pm' : 'am';
                    hours = hours % 12;
                    hours = hours ? hours : 12; // the hour '0' should be '12'
                    
                    // Format minutes to always have two digits
                    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    
                    // Format the time part if present
                    // const timeString = value.includes(':') ? ` ${hours}:${formattedMinutes}${ampm}` : '';
    
                    // Format the date as "Month day, year"
                    newFormat = `${month} ${day}, ${year}`; //${timeString}
                break;

                case 'MM d, yy h:m':{
                    const months = [
                        "January", "February", "March", "April", "May", "June",
                        "July", "August", "September", "October", "November", "December"
                    ];

                    // Extract the year, month, and day from the Date object
                    const year = manilaDate.getFullYear();
                    const month = months[manilaDate.getMonth()];
                    const day = manilaDate.getDate();

                    // Extract the hours and minutes from the Date object
                    let hours = manilaDate.getHours();
                    const minutes = manilaDate.getMinutes();

                    // Determine AM or PM suffix and convert hours to 12-hour format
                    const ampm = hours >= 12 ? 'pm' : 'am';
                    hours = hours % 12;
                    hours = hours ? hours : 12; // the hour '0' should be '12'
     
                    // Format minutes to always have two digits
                    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
                    const timeString = `${hours}:${formattedMinutes}${ampm}`;
                    newFormat = `${month} ${day}, ${year} ${timeString}`; //${timeString}
    
                }
                break;

                case 'yy-mm-dd':{
                    const year = manilaDate.getFullYear()
                    const month = String(manilaDate.getMonth() + 1).padStart(2, '0') // Months are 0-indexed, so add 1
                    const day = String(manilaDate.getDate()).padStart(2, '0')
                    newFormat =  `${year}-${month}-${day}`
                }
                break;

                case 'date':
                default: {
                    newFormat = manilaDate
                }
            }
        }
    
    }

    return newFormat
};

export const formatTime = (dateObj: Date) => {
    // Extract the time parts
    const hours = String(dateObj.getHours()).padStart(2, '0')
    const minutes = String(dateObj.getMinutes()).padStart(2, '0')
    const seconds = String(dateObj.getSeconds()).padStart(2, '0')
  
    return `${hours}:${minutes}:00`
}
  
export const convertTime24to12 = (time24: any) => {
    // Split the input time into hours and minutes
    let [hours, minutes] = time24.split(':')
  
    // Convert hours from string to number
    hours = parseInt(hours, 10)
  
    // Determine AM or PM
    let period = hours >= 12 ? 'PM' : 'AM'
  
    // Convert hours to 12-hour format
    hours = hours % 12 || 12
  
    // Return the formatted time
    return `${hours}:${minutes} ${period}`
}

export const checkArrayType = (arr: any[] | undefined) => {
    if(arr !== undefined){
       const hasOnlyObjects = arr.every((item: any) => item && typeof item === 'object');
       const hasOnlyPrimitives = arr.every((item: any) => typeof item !== 'object' || item === null);
       
       return hasOnlyObjects ? 'objects' : hasOnlyPrimitives ? 'primitives' : 'mixed';
    }
    return 'false'
   }

export const formatNumber = (value:string) => { // 1234 -> 1,234.00
    // Ensure the value is treated as a number
    let number = parseFloat(value);

    // Format the number with commas and two decimal places
    return number.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export const parseFullName = (fullName: string)=> {
    if (!fullName.includes(',')) {
        throw new Error('Invalid format. Expected a comma in the full name.');
    }

    let [part1, part2] = fullName.split(',').map(p => p.trim());
    let nameParts1 = part1.split(' ');
    let nameParts2 = part2.split(' ');

    let LastName, Name, MiddleName;

    switch (true) {
        // Format: "LastName, Name MiddleName"
        case (nameParts1.length === 1 && nameParts2.length >= 1):
            LastName = nameParts1[0];
            Name = nameParts2[0];
            MiddleName = nameParts2[1] || '';
            break;

        // Format: "Name MiddleName, LastName"
        case (nameParts2.length === 1 && nameParts1.length >= 1):
            LastName = nameParts2[0];
            Name = nameParts1[0];
            MiddleName = nameParts1[1] || '';
            break;

        default:
            throw new Error('Unexpected name format.');
    }

    return {
        LastName,
        Name,
        MiddleName
    };
}


export const rgbToShorthandHex = (rgb: any) => {
    // Extract red, green, and blue values
    const { r, g, b } = rgb;

    // Helper to approximate and convert each color to shorthand
    function approximate(value: any) {
        const shorthand = Math.round(value / 17).toString(16); // Approximate and convert to hex
        return shorthand;
    }

    // Generate shorthand hex
    const hex = `#${approximate(r)}${approximate(g)}${approximate(b)}`;
    return hex;
}

export const darkenHex = (hex: any, percent: any) => {
  let r = parseInt(hex.slice(1, 3), 16)
  let g = parseInt(hex.slice(3, 5), 16)
  let b = parseInt(hex.slice(5, 7), 16)

  r = Math.max(0, Math.floor(r * (1 - percent)))
  g = Math.max(0, Math.floor(g * (1 - percent)))
  b = Math.max(0, Math.floor(b * (1 - percent)))

  return (
    '#' +
    r.toString(16).padStart(2, '0') +
    g.toString(16).padStart(2, '0') +
    b.toString(16).padStart(2, '0')
  )
}

export const base64ToFile = (base64: any, settings: any = {}) =>{
    // Base64 string (truncated for brevity)
    // Step 1: Remove the Base64 prefix
    const base64Data = base64.replace(/^data:image\/png;base64,/, "");

    // Step 2: Decode the Base64 string to a binary array
    const binaryData = atob(base64Data);
    const binaryArray = new Uint8Array(binaryData.length);
    for (let i = 0; i < binaryData.length; i++) {
    binaryArray[i] = binaryData.charCodeAt(i);
    }

    // Step 3: Create a Blob from the binary data
    const blob = new Blob([binaryArray], { type: "image/png" });

    let filename = settings.name ? settings.name : 'image.png'
    let filetype = settings.filetype ? settings.filetype: 'image/png'

    // Step 4: Optionally create a File object (if you need a file name)
    const file = new File([blob], filename, { type: filetype });

    // Save or use the file
    console.log(file);
    return file
}

export const fileImageObjectUrl = (file: any): string => {
    const extension = file.name.split('.').pop()?.toLowerCase() || "";
    
    const imageMap: Record<string, URL> = {
        pdf: PDF_LOGO,
        doc: DOC_LOGO,
        docx: DOC_LOGO,
        png: PNG_LOGO,
        jpg: JPG_LOGO,
        jpeg: JPG_LOGO,
        csv: CSV_LOGO,
        txt: TXT_LOGO,
        ppt: PPT_LOGO,
        pptx: PPT_LOGO,
    };

    return (imageMap[extension] || JBLMGH_LOGO).href;
};

export async function base64toBlob(data: any) {
    const base64String = data;
    const decodedData = atob(base64String);
    const byteArray = new Uint8Array(decodedData.length);
    for (let i = 0; i < decodedData.length; i++) {
      byteArray[i] = decodedData.charCodeAt(i);
    }
    const blob = new Blob([byteArray], {
      type: "application/octet-stream",
    });
  
    return blob;
  }

export const deepClone = <T>(obj: T, seen = new WeakMap()): T => {
    if (obj === null || typeof obj !== 'object') return obj;

    // Handle circular references
    if (seen.has(obj)) return seen.get(obj) as T;

    if (obj instanceof Date) return new Date(obj) as T;
    if (obj instanceof RegExp) return new RegExp(obj.source, obj.flags) as T;
    if (obj instanceof Map) {
        const copy = new Map();
        seen.set(obj, copy);
        obj.forEach((value, key) => copy.set(deepClone(key, seen), deepClone(value, seen)));
        return copy as T;
    }
    if (obj instanceof Set) {
        const copy = new Set();
        seen.set(obj, copy);
        obj.forEach(value => copy.add(deepClone(value, seen)));
        return copy as T;
    }

    // Handle ArrayBuffer & TypedArrays
    if (obj instanceof ArrayBuffer) return obj.slice(0) as T;
    if (ArrayBuffer.isView(obj)) {
        return new (obj.constructor as any)(obj) as T; // Clones Int8Array, Float32Array, etc.
    }

    // Handle Error objects
    if (obj instanceof Error) {
        const copy = new (obj.constructor as any)(obj.message);
        copy.stack = obj.stack;
        seen.set(obj, copy);
        return copy as T;
    }

    // Clone objects and arrays
    const copy = Array.isArray(obj) ? [] : Object.create(Object.getPrototypeOf(obj));
    seen.set(obj, copy);

    for (const [key, value] of Object.entries(obj)) {
        (copy as any)[key] = deepClone(value, seen);
    }

    return copy as T;
};

export const deepUpdate = <T extends Record<string, any>>(target: T, source: Partial<T>): void => {
  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      const sourceValue = source[key];
      const targetValue = target[key];

      if (
        sourceValue &&
        typeof sourceValue === "object" &&
        !Array.isArray(sourceValue)
      ) {
        // Ensure the target key exists as an object before merging
        if (!targetValue || typeof targetValue !== "object" || Array.isArray(targetValue)) {
          (target as any)[key] = {};
        }
        deepUpdate(target[key], sourceValue);
      } else {
        // Overwrite primitives and arrays entirely
        target[key] = sourceValue as T[Extract<keyof T, string>];
      }
    }
  }
};