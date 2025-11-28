import downloadFile from '@/services/download_file'
import { API_PATH } from '@/config';

export const getImage = (path: string) => {
    const ret = API_PATH + "/modules/new/user_image.php?" + "&path=" + path

    return ret
}