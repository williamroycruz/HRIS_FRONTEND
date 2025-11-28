/*
|-------------------------------------------------------------------------
|    const result_file = await downloadFile(rsp/pds/${applicant.appid}/${applicant.submitted_pds.filename}, 
|      {
|       name: applicant.submitted_pds.name, download:false
|      }
|    )
|-------------------------------------------------------------------------
*/

import axios from '@/services/axios'
import { DOWNLOAD_FILE_API } from '@/api_config'

function base64toBlob(data: any){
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

async function down(blob: any, fileName: any) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName || "download";
    // Append the anchor to the body
    document.body.appendChild(a);
    // Trigger the click event
    a.click();
    // Remove the anchor from the body
    document.body.removeChild(a);
    // Revoke the URL to free up resources
    URL.revokeObjectURL(url);
}

const viewblob = async(data: any, file: any)=>{ 
  console.log(data)
  console.log(file)
//   let mimetype = 'application/pdf'
//   const parts = file.split('/')
//   const get = parts[parts.length - 1];
//   const type = get.split('.')[1]
//   if(type == 'jpeg' || type == 'jpg' || type == 'png'){
//       mimetype = `image/${type}`
//   }
//  const new_window = window.open(URL.createObjectURL(new Blob([data], { type: mimetype })), "_blank")

  let mimetype = 'application/pdf';

  // Determine the MIME type based on file extension
  if (file.extension === 'jpeg' || file.extension === 'jpg' || file.extension === 'png') {
    mimetype = `image/${file.extension}`;
  }

  // Decode base64 data into binary
  const binaryData = atob(data); // Decode base64 string
  const byteArray = new Uint8Array(binaryData.length);

  for (let i = 0; i < binaryData.length; i++) {
    byteArray[i] = binaryData.charCodeAt(i);
  }

  // Create Blob and open in new tab
  const newWindow = window.open(
    URL.createObjectURL(new Blob([byteArray], { type: mimetype })),
    "_blank"
  );

 
}

const downloadBlob = async(data: any, file: any, settings: any) => {
  // Determine the MIME type based on file extension
  let mimetype = 'application/pdf';
  console.log(file)
  if (file.extension === 'jpeg' || file.extension === 'jpg' || file.extension === 'png') {
    mimetype = `image/${file.extension}`;
  }

  // Decode base64 data into binary
  const binaryData = atob(data); // Decode base64 string
  const byteArray = new Uint8Array(binaryData.length);

  for (let i = 0; i < binaryData.length; i++) {
    byteArray[i] = binaryData.charCodeAt(i);
  }

  // Create Blob and generate a download link
  const blob = new Blob([byteArray], { type: mimetype });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);

  let file_name = settings.name ? settings.name : file.basename

  link.download = `${file_name}.${file.extension}`; // Set the filename
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link); // Clean up the DOM
};


// HRIS/resources/${path}
const downloadFile = async (path: any, settings: any = {}) =>{

    // settings.download = settings.download ? settings.download : true
    settings.name = settings.name ? settings.name : settings.file
    settings.blob = settings.blob == false ? settings.blob : true

    const send_data = {
        path: path
    }

    console.log('downloadFile send data')
    const response = await axios.post(DOWNLOAD_FILE_API, send_data)

    console.log(response)

    if(settings.download == false){
      console.log('open window')
      await viewblob(response.data.blob, response.data.file)
    }else{
      console.log('download window')

      await downloadBlob(response.data.blob, response.data.file, settings)
    }
}

export default downloadFile