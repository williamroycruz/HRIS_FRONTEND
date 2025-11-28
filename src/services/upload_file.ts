/*
|-------------------------------------------------------------------------
|   const upload_response = await upFile(announcementsModel.value.files, {
|      path: 'rsp\\ipcr',
|      unique: true
|   })
|-------------------------------------------------------------------------
*/

import axios from '@/services/axios'
import { UPLOAD_FILE_API } from '@/api_config'

const upFile = async(files: any[], settings: any = {}) => {
    console.log('upFile')
    console.log(files)
    console.log(settings)
    console.log(settings.unique)

    settings.size = settings.size ? settings.size : 25;
    settings.type = settings.type ? settings.type : 'open';
    settings.unique = settings.unique ??= true;
    settings.path = settings.path ? settings.path : 'folder_fallback'; //access in case you forgot the folder to place (eligibility, worksheet etc..)
    settings.category = settings.category ? settings.category : 'category_fallback'; //access fallback folder in case you forgot the category key (rsp, lnd, pm, pmu)
    settings.receipients = settings.receipients ? settings.receipients  : []

    console.log(settings.unique)


    const fileList = files;
    const send_data = new FormData();

    if(settings.receipients.length != 0){
        for (const receipient of settings.receipients){
            send_data.append('receipients[]', JSON.stringify(receipient))
        }
    }

    for(const file of fileList){
        send_data.append('file[]', file)
    }
    
    send_data.append('unique', settings.unique)
    send_data.append('path', settings.path)
    send_data.append('category', settings.category)

    const response = await axios.post(UPLOAD_FILE_API, send_data)

    return response


}

export default upFile;