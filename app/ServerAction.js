"use server"
// create user 

export const createUser =  async (formDate)=>{
    const name = formDate.get("name");
    console.log("Server.....");
    
    console.log("Save user detailes", name)
    // api call to store in database
} 

