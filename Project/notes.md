here we create two layouts 
1. AUTH : it has login or register
2. MAIN : all rest pages like home shop cart 
we make our MAIN part protected agar user login hoga tabhi hum iss main wale part par aa paenge else nahi



we do form handling and main protection
form validation = https://chatgpt.com/c/6a9094aa-f2a0-83e9-b18d-f2ab534a6658

now to save userdata in local storage 

here we are calling api 2 times one for user and 1 or product so instead of calling that 2 times differently we create a single file to handle axios
this single file will call and accept all responeses and transfer the response to needed component

now this axiosinstance is managing our api call from backend to component if we want to do something between our axios that is middleware known as interceptors 
we have 2 interceptors
.interceptors.response
read about it 